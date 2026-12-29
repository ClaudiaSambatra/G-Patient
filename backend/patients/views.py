from django.db.models import Q
from django.http import FileResponse, Http404, HttpResponse
from django.utils.text import get_valid_filename
from rest_framework import filters, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import IsAuthenticated

from accounts.permissions import IsAdmin, IsSecretaireOuMedecinOuAdmin
from config.parametres import param_date, param_identifiant

from .models import DocumentMedical, Patient
from .pdf import generer_dossier_patient_pdf
from .serializers import DocumentMedicalSerializer, PatientSerializer


def _borne_periode(champ, date_debut, date_fin):
    """Construit un prédicat Q borné sur un même lien relationnel (évite le croisement entre deux lignes)."""
    critere = Q()
    if date_debut:
        critere &= Q(**{f"{champ}__gte": date_debut})
    if date_fin:
        critere &= Q(**{f"{champ}__lte": date_fin})
    return critere


class PatientViewSet(viewsets.ModelViewSet):
    """
    CRUD complet sur les patients (module 2 du cahier des charges).
    Recherche multicritères (module 14) : ?search=, ?pathologie=, ?medecin=,
    ?sexe=, ?groupe_sanguin=, ?date_debut=, ?date_fin=.
    Export PDF complet du dossier (module 13) : GET /api/patients/{id}/pdf/.
    """
    # Les patients enregistrés le plus récemment en haut de la liste
    queryset = Patient.objects.prefetch_related('documents').order_by('-date_creation', '-id')
    serializer_class = PatientSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['nom', 'prenom', 'contact', 'email']

    def get_permissions(self):
        if self.action == 'destroy':
            return [IsAuthenticated(), IsAdmin()]
        return [IsAuthenticated(), IsSecretaireOuMedecinOuAdmin()]

    def get_queryset(self):
        queryset = super().get_queryset()
        besoin_distinct = False

        sexe = (self.request.query_params.get('sexe') or '').strip()
        if sexe in (Patient.Sexe.MASCULIN, Patient.Sexe.FEMININ):
            queryset = queryset.filter(sexe=sexe)

        groupe_sanguin = (self.request.query_params.get('groupe_sanguin') or '').strip()
        if groupe_sanguin:
            queryset = queryset.filter(groupe_sanguin=groupe_sanguin)

        medecin_id = param_identifiant(self.request, 'medecin')
        if medecin_id:
            queryset = queryset.filter(
                Q(rendez_vous__medecin_id=medecin_id)
                | Q(consultations__medecin__medecin_profile__id=medecin_id)
            )
            besoin_distinct = True

        pathologie = (self.request.query_params.get('pathologie') or '').strip()
        if pathologie:
            queryset = queryset.filter(
                Q(antecedents__icontains=pathologie)
                | Q(consultations__diagnostic__icontains=pathologie)
                | Q(consultations__motif__icontains=pathologie)
                | Q(consultations__observations__icontains=pathologie)
            )
            besoin_distinct = True

        date_exacte = param_date(self.request, 'date')
        date_debut = date_exacte or param_date(self.request, 'date_debut')
        date_fin = date_exacte or param_date(self.request, 'date_fin')
        if date_debut or date_fin:
            queryset = queryset.filter(
                _borne_periode('consultations__date_consultation__date', date_debut, date_fin)
                | _borne_periode('rendez_vous__date_heure__date', date_debut, date_fin)
                | _borne_periode('date_creation__date', date_debut, date_fin)
            )
            besoin_distinct = True

        if besoin_distinct:
            queryset = queryset.distinct()
        return queryset

    @action(detail=True, methods=['get'], url_path='pdf')
    def pdf(self, request, pk=None):
        """Génère le dossier médical complet du patient au format PDF A4 (module 13)."""
        patient = self.get_object()
        contenu = generer_dossier_patient_pdf(patient, utilisateur=request.user)
        reponse = HttpResponse(contenu, content_type='application/pdf')
        reponse['Content-Disposition'] = f'inline; filename="dossier-patient-{patient.id}.pdf"'
        return reponse


class DocumentMedicalViewSet(viewsets.ModelViewSet):
    queryset = DocumentMedical.objects.all()
    serializer_class = DocumentMedicalSerializer
    parser_classes = [MultiPartParser, FormParser]

    def get_permissions(self):
        return [IsAuthenticated(), IsSecretaireOuMedecinOuAdmin()]

    def get_queryset(self):
        queryset = super().get_queryset()
        patient_id = param_identifiant(self.request, 'patient')
        if patient_id:
            queryset = queryset.filter(patient_id=patient_id)
        return queryset

    @action(detail=True, methods=['get'], url_path='telecharger')
    def telecharger(self, request, pk=None):
        """Sert une pièce jointe seulement après authentification et contrôle de rôle."""
        document = self.get_object()
        try:
            fichier = document.fichier.open('rb')
        except (FileNotFoundError, OSError, ValueError) as exc:
            raise Http404("Le fichier demandé est introuvable.") from exc
        nom = get_valid_filename(document.nom or 'document-medical')
        return FileResponse(fichier, as_attachment=True, filename=nom)
