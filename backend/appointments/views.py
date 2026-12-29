from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import RendezVous
from .serializers import RendezVousSerializer
from .services import traiter_accueil_consultation, traiter_accueil_suivi
from accounts.permissions import (
    IsSecretaireOuMedecinOuAdmin,
    IsSecretaireOuAdmin,
    IsAdmin,
)
from config.parametres import param_identifiant, param_date


class RendezVousViewSet(viewsets.ModelViewSet):
    """
    CRUD complet pour les rendez-vous.
    Lecture accessible aux Secrétaires, Médecins, et Admins.
    Création/Modification réservées aux Secrétaires et Admins.
    Suppression définitive réservée exclusivement aux Administrateurs.
    """
    serializer_class = RendezVousSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['motif', 'patient__nom', 'patient__prenom', 'medecin__utilisateur__last_name']

    def get_permissions(self):
        if self.action in ['list', 'retrieve', 'controle_eligible', 'historique_suivi']:
            permission_classes = [IsAuthenticated, IsSecretaireOuMedecinOuAdmin]
        elif self.action == 'destroy':
            permission_classes = [IsAuthenticated, IsAdmin]
        else:
            permission_classes = [IsAuthenticated, IsSecretaireOuAdmin]
        return [permission() for permission in permission_classes]

    def get_queryset(self):
        user = self.request.user
        queryset = RendezVous.objects.all().select_related(
            'patient', 'medecin__utilisateur', 'consultation', 'consultation_origine', 'facture'
        )

        # Si l'utilisateur est un médecin, il ne voit que ses rendez-vous
        if user.role == 'MEDECIN':
            queryset = queryset.filter(medecin__utilisateur=user)
        else:
            medecin_id = param_identifiant(self.request, 'medecin')
            if medecin_id:
                queryset = queryset.filter(medecin_id=medecin_id)

        # Filtre statut
        statut = self.request.query_params.get('statut')
        if statut:
            queryset = queryset.filter(statut=statut)

        # Filtre type
        type_rdv = self.request.query_params.get('type')
        if type_rdv:
            queryset = queryset.filter(type=type_rdv)

        # Filtres par date (jour exact ou intervalle)
        date_str = param_date(self.request, 'date')
        date_debut = param_date(self.request, 'date_debut')
        date_fin = param_date(self.request, 'date_fin')

        if date_str:
            queryset = queryset.filter(date_heure__date=date_str)
        if date_debut:
            queryset = queryset.filter(date_heure__date__gte=date_debut)
        if date_fin:
            queryset = queryset.filter(date_heure__date__lte=date_fin)

        # Les rendez-vous les plus récents en haut de la liste
        return queryset.order_by('-date_heure', '-id')

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        if instance.statut == RendezVous.Statut.TERMINE or (hasattr(instance, 'consultation') and instance.consultation is not None):
            return Response(
                {"detail": "Impossible de supprimer un rendez-vous terminé ou lié à une consultation."},
                status=status.HTTP_400_BAD_REQUEST
            )
        return super().destroy(request, *args, **kwargs)

    @action(detail=False, methods=['get'], url_path='controle-eligible')
    def controle_eligible(self, request):
        patient_id = param_identifiant(request, 'patient')
        date_str = request.query_params.get('date')

        if not patient_id or not date_str:
            return Response({"eligible": False, "consultation_origine": None})

        from datetime import datetime, timedelta, date as dt_date
        from consultations.models import Consultation

        try:
            if 'T' in date_str:
                target_date = datetime.fromisoformat(date_str).date()
            else:
                target_date = dt_date.fromisoformat(date_str)
        except Exception:
            return Response({"eligible": False, "consultation_origine": None})

        date_min = target_date - timedelta(days=15)

        eligible_consult = Consultation.objects.filter(
            patient_id=patient_id,
            rendez_vous__type=RendezVous.Type.CONSULTATION,
            rendez_vous__statut=RendezVous.Statut.TERMINE,
            date_consultation__date__gte=date_min,
            date_consultation__date__lte=target_date
        ).order_by('-date_consultation', '-id').first()

        if eligible_consult:
            return Response({"eligible": True, "consultation_origine": eligible_consult.id})
        return Response({"eligible": False, "consultation_origine": None})

    @action(detail=True, methods=['post'], url_path='annuler')
    def annuler(self, request, pk=None):
        instance = self.get_object()
        if instance.statut in [RendezVous.Statut.ANNULE, RendezVous.Statut.TERMINE]:
            return Response(
                {"detail": f"Un rendez-vous avec le statut '{instance.get_statut_display()}' ne peut plus être annulé."},
                status=status.HTTP_400_BAD_REQUEST
            )
        instance.statut = RendezVous.Statut.ANNULE
        instance.save()
        if hasattr(instance, 'facture') and instance.facture and instance.facture.statut == 'IMPAYEE':
            instance.facture.statut = 'ANNULEE'
            instance.facture.save(update_fields=['statut'])
        serializer = self.get_serializer(instance)
        return Response(serializer.data, status=status.HTTP_200_OK)

    @action(detail=True, methods=['post'], url_path='retablir')
    def retablir(self, request, pk=None):
        instance = self.get_object()
        if instance.statut != RendezVous.Statut.ANNULE:
            return Response(
                {"detail": "Seul un rendez-vous annulé peut être rétabli en 'Planifié'."},
                status=status.HTTP_400_BAD_REQUEST
            )
        instance.statut = RendezVous.Statut.PLANIFIE
        instance.save()
        if hasattr(instance, 'facture') and instance.facture and instance.facture.statut == 'ANNULEE':
            instance.facture.statut = 'IMPAYEE'
            instance.facture.save(update_fields=['statut'])
        serializer = self.get_serializer(instance)
        return Response(serializer.data, status=status.HTTP_200_OK)

    @action(detail=False, methods=['post'], url_path='accueil-consultation')
    def accueil_consultation(self, request):
        """
        Parcours A : Accueil pour consultation normale.
        """
        return traiter_accueil_consultation(
            self.get_serializer,
            request.data.get('patient'),
            request.data.get('medecin'),
            (request.data.get('motif') or '').strip()
        )

    @action(detail=False, methods=['post'], url_path='accueil-suivi')
    def accueil_suivi(self, request):
        """
        Parcours B : Accueil pour suivi de consultation.
        """
        return traiter_accueil_suivi(
            self.get_serializer,
            request.data.get('patient'),
            request.data.get('medecin'),
            request.data.get('consultation_origine'),
            (request.data.get('motif') or '').strip()
        )

    @action(detail=False, methods=['get'], url_path='historique-suivi')
    def historique_suivi(self, request):
        """
        Retourne l'historique complet des consultations d'un patient avec recommandation de suivi,
        disponibilité du praticien initial, et statut d'éligibilité pour le choix de la secrétaire.
        """
        patient_id = param_identifiant(request, 'patient')
        if not patient_id:
            return Response({"detail": "Le paramètre 'patient' est requis."}, status=status.HTTP_400_BAD_REQUEST)

        from patients.models import Patient
        from consultations.services import lister_consultations_suivi_possibles, calculer_eligibilite_controle

        patient = Patient.objects.filter(pk=patient_id).first()
        if not patient:
            return Response({"detail": "Patient introuvable."}, status=status.HTTP_404_NOT_FOUND)

        consultations_suivi = lister_consultations_suivi_possibles(patient)
        eligibilite_globale = calculer_eligibilite_controle(patient)

        return Response({
            'patient_id': patient.id,
            'patient_nom': f"{patient.nom} {patient.prenom}".strip(),
            'patient_contact': patient.contact,
            'patient_allergies': patient.allergies,
            'patient_antecedents': patient.antecedents,
            'eligibilite_globale': eligibilite_globale,
            'consultations': consultations_suivi
        })

    @action(detail=True, methods=['post'], url_path='envoyer-rappel')
    def envoyer_rappel(self, request, pk=None):
        """Envoie (ou renvoie) immédiatement un courriel de rappel pour ce rendez-vous."""
        from .rappels import envoyer_rappel_rendezvous

        instance = self.get_object()
        try:
            ok, code = envoyer_rappel_rendezvous(instance, force=True, raise_on_error=True)
        except Exception:
            return Response(
                {"detail": "L'envoi du courriel de rappel a échoué (vérifiez la configuration SMTP)."},
                status=status.HTTP_502_BAD_GATEWAY,
            )

        if not ok:
            messages_erreur = {
                'statut_ineligible': "Seul un rendez-vous « Planifié » ou « Confirmé » peut recevoir un rappel.",
                'rdv_passe': "Impossible d'envoyer un rappel pour un rendez-vous déjà passé.",
                'sans_email': "Ce patient n'a pas d'adresse e-mail renseignée.",
            }
            return Response(
                {"detail": messages_erreur.get(code, "Rappel impossible pour ce rendez-vous.")},
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = self.get_serializer(instance)
        return Response(
            {
                "detail": f"Rappel envoyé à {instance.patient.courriel_destinataire()}.",
                "rendez_vous": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @action(detail=False, methods=['post'], url_path='envoyer-rappels')
    def envoyer_rappels(self, request):
        """Déclenche l'envoi groupé des rappels pour les rendez-vous à venir (par défaut 24h)."""
        from .rappels import envoyer_rappels_a_venir

        brut = request.data.get('heures') or request.query_params.get('heures') or 24
        try:
            heures = max(1, min(168, int(brut)))
        except (TypeError, ValueError):
            return Response(
                {"detail": "Le paramètre 'heures' doit être un entier entre 1 et 168."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        bilan = envoyer_rappels_a_venir(heures=heures)
        return Response(bilan, status=status.HTTP_200_OK)
