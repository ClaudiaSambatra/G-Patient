from django.conf import settings
from django.db import IntegrityError, transaction
from django.utils import timezone
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsSecretaireOuMedecinOuAdmin
from appointments.models import RendezVous
from .models import Teleconsultation
from .serializers import TeleconsultationSerializer


class TeleconsultationPagination(PageNumberPagination):
    page_size = 50
    page_size_query_param = 'page_size'
    max_page_size = 100


def _est_admin(user):
    return user.is_superuser or user.role == user.Role.ADMIN


def _est_medecin_de_la_seance(user, seance):
    return user.role == user.Role.MEDECIN and seance.rendez_vous.medecin.utilisateur_id == user.id


class TeleconsultationViewSet(viewsets.ModelViewSet):
    serializer_class = TeleconsultationSerializer
    permission_classes = [IsAuthenticated, IsSecretaireOuMedecinOuAdmin]
    pagination_class = TeleconsultationPagination
    http_method_names = ['get', 'post', 'patch', 'head', 'options']

    def get_queryset(self):
        queryset = Teleconsultation.objects.select_related(
            'rendez_vous__patient', 'rendez_vous__medecin__utilisateur'
        )
        if self.request.user.role == self.request.user.Role.MEDECIN and not _est_admin(self.request.user):
            queryset = queryset.filter(rendez_vous__medecin__utilisateur=self.request.user)
        return queryset

    def perform_create(self, serializer):
        rendez_vous = serializer.validated_data['rendez_vous']
        if self.request.user.role == self.request.user.Role.MEDECIN and rendez_vous.medecin.utilisateur_id != self.request.user.id:
            raise PermissionDenied("Vous ne pouvez planifier une séance que pour vos propres rendez-vous.")
        try:
            with transaction.atomic():
                serializer.save(creee_par=self.request.user)
        except IntegrityError as exc:
            raise ValidationError({'rendez_vous': "Une téléconsultation existe déjà pour ce rendez-vous."}) from exc

    def update(self, request, *args, **kwargs):
        seance = self.get_object()
        if not (_est_admin(request.user) or _est_medecin_de_la_seance(request.user, seance)):
            raise PermissionDenied("Seul le médecin concerné peut modifier les notes de séance.")
        if set(request.data.keys()) != {'notes'}:
            raise ValidationError("Seules les notes internes peuvent être modifiées ici.")
        return super().update(request, *args, **kwargs)

    def partial_update(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def _verifier_medecin(self, request, seance):
        if not (_est_admin(request.user) or _est_medecin_de_la_seance(request.user, seance)):
            raise PermissionDenied("Seul le médecin concerné ou un administrateur peut gérer cette séance.")

    @action(detail=True, methods=['post'])
    def demarrer(self, request, pk=None):
        seance = self.get_object()
        self._verifier_medecin(request, seance)
        if seance.statut != Teleconsultation.Statut.PLANIFIEE:
            raise ValidationError({'statut': "Seule une séance planifiée peut être démarrée."})
        if seance.rendez_vous.statut in (
            RendezVous.Statut.ANNULE,
            RendezVous.Statut.TERMINE,
            RendezVous.Statut.NON_VENU,
        ):
            raise ValidationError({'rendez_vous': "Le rendez-vous associé n'est plus actif."})
        seance.statut = Teleconsultation.Statut.EN_COURS
        seance.date_debut = timezone.now()
        seance.save(update_fields=['statut', 'date_debut'])
        return Response(self.get_serializer(seance).data)

    @action(detail=True, methods=['post'])
    def terminer(self, request, pk=None):
        seance = self.get_object()
        self._verifier_medecin(request, seance)
        if seance.statut != Teleconsultation.Statut.EN_COURS:
            raise ValidationError({'statut': "Seule une séance en cours peut être terminée."})
        seance.statut = Teleconsultation.Statut.TERMINEE
        seance.date_fin = timezone.now()
        seance.save(update_fields=['statut', 'date_fin'])
        return Response(self.get_serializer(seance).data)

    @action(detail=True, methods=['post'])
    def annuler(self, request, pk=None):
        seance = self.get_object()
        if not (_est_admin(request.user) or request.user.role == request.user.Role.SECRETAIRE or _est_medecin_de_la_seance(request.user, seance)):
            raise PermissionDenied("Vous ne pouvez pas annuler cette séance.")
        if seance.statut in (Teleconsultation.Statut.TERMINEE, Teleconsultation.Statut.ANNULEE):
            raise ValidationError({'statut': "Cette séance est déjà clôturée."})
        seance.statut = Teleconsultation.Statut.ANNULEE
        seance.date_fin = timezone.now()
        seance.save(update_fields=['statut', 'date_fin'])
        return Response(self.get_serializer(seance).data)


class TeleconsultationPubliqueView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        token = request.data.get('token', '')
        if not isinstance(token, str) or len(token) != 64:
            return Response({'detail': "Lien de téléconsultation invalide."}, status=status.HTTP_404_NOT_FOUND)
        seance = Teleconsultation.objects.filter(token=token).only(
            'room_id', 'statut', 'rendez_vous__date_heure'
        ).first()
        if not seance:
            return Response({'detail': "Lien de téléconsultation invalide."}, status=status.HTTP_404_NOT_FOUND)
        statut = seance.statut
        if seance.rendez_vous.statut in (
            RendezVous.Statut.ANNULE,
            RendezVous.Statut.TERMINE,
            RendezVous.Statut.NON_VENU,
        ) and statut in (
            Teleconsultation.Statut.PLANIFIEE,
            Teleconsultation.Statut.EN_COURS,
        ):
            statut = Teleconsultation.Statut.ANNULEE
        return Response({
            'statut': statut,
            'date_heure': seance.rendez_vous.date_heure,
            'room_id': seance.room_id if statut == Teleconsultation.Statut.EN_COURS else None,
            'jitsi_base_url': getattr(settings, 'JITSI_BASE_URL', 'https://meet.jit.si'),
        })
