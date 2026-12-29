from rest_framework import serializers
from django.utils import timezone

from appointments.models import RendezVous
from .models import Teleconsultation


class TeleconsultationSerializer(serializers.ModelSerializer):
    patient_nom = serializers.SerializerMethodField(read_only=True)
    medecin_id = serializers.IntegerField(source='rendez_vous.medecin_id', read_only=True)
    medecin_nom = serializers.SerializerMethodField(read_only=True)
    date_heure = serializers.DateTimeField(source='rendez_vous.date_heure', read_only=True)
    patient_id = serializers.IntegerField(source='rendez_vous.patient_id', read_only=True)
    lien_patient = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Teleconsultation
        fields = [
            'id', 'rendez_vous', 'patient_id', 'patient_nom', 'medecin_id',
            'medecin_nom', 'date_heure', 'statut', 'notes', 'token',
            'room_id', 'lien_patient', 'date_creation', 'date_debut', 'date_fin',
        ]
        read_only_fields = [
            'id', 'patient_id', 'patient_nom', 'medecin_id', 'medecin_nom',
            'date_heure', 'statut', 'token', 'room_id', 'lien_patient',
            'date_creation', 'date_debut', 'date_fin',
        ]

    def get_fields(self):
        fields = super().get_fields()
        request = self.context.get('request')
        if request and request.user.is_authenticated and request.user.role == request.user.Role.SECRETAIRE:
            fields.pop('notes', None)
        return fields

    def validate_rendez_vous(self, rendez_vous):
        if rendez_vous.type != RendezVous.Type.CONSULTATION:
            raise serializers.ValidationError("La téléconsultation doit être liée à un rendez-vous de consultation.")
        if rendez_vous.statut in (RendezVous.Statut.ANNULE, RendezVous.Statut.TERMINE, RendezVous.Statut.NON_VENU):
            raise serializers.ValidationError("Ce rendez-vous n'est plus actif.")
        if rendez_vous.date_heure < timezone.now():
            raise serializers.ValidationError("Ce rendez-vous est déjà passé.")
        if hasattr(rendez_vous, 'teleconsultation'):
            raise serializers.ValidationError("Ce rendez-vous possède déjà une téléconsultation.")
        return rendez_vous

    def get_patient_nom(self, obj):
        patient = obj.rendez_vous.patient
        return f"{patient.nom} {patient.prenom}".strip()

    def get_medecin_nom(self, obj):
        user = obj.rendez_vous.medecin.utilisateur
        full_name = f"{user.first_name} {user.last_name}".strip()
        return f"Dr. {full_name}" if full_name else user.username

    def get_lien_patient(self, obj):
        return f"/teleconsultation/{obj.token}/"
