import uuid

from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone


class Teleconsultation(models.Model):
    class Statut(models.TextChoices):
        PLANIFIEE = 'PLANIFIEE', 'Planifiée'
        EN_COURS = 'EN_COURS', 'En cours'
        TERMINEE = 'TERMINEE', 'Terminée'
        ANNULEE = 'ANNULEE', 'Annulée'

    rendez_vous = models.OneToOneField(
        'appointments.RendezVous',
        on_delete=models.PROTECT,
        related_name='teleconsultation',
    )
    room_id = models.CharField(max_length=64, unique=True, editable=False)
    token = models.CharField(max_length=64, unique=True, editable=False)
    statut = models.CharField(
        max_length=16,
        choices=Statut.choices,
        default=Statut.PLANIFIEE,
        db_index=True,
    )
    notes = models.TextField(blank=True, default='')
    creee_par = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='teleconsultations_creees',
    )
    date_creation = models.DateTimeField(auto_now_add=True)
    date_debut = models.DateTimeField(null=True, blank=True)
    date_fin = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['rendez_vous__date_heure']
        verbose_name = 'Téléconsultation'
        verbose_name_plural = 'Téléconsultations'

    def clean(self):
        super().clean()
        if self.rendez_vous_id and self.rendez_vous.type != 'CONSULTATION':
            raise ValidationError({
                'rendez_vous': "Une téléconsultation doit être liée à un rendez-vous de consultation."
            })
        if self.rendez_vous_id and self.rendez_vous.statut in ('ANNULE', 'TERMINE', 'NON_VENU'):
            raise ValidationError({
                'rendez_vous': "Ce rendez-vous n'est plus actif et ne peut pas être téléconsulté."
            })
        if self.rendez_vous_id and self.rendez_vous.date_heure < timezone.now():
            raise ValidationError({
                'rendez_vous': "Une téléconsultation ne peut pas être planifiée sur un rendez-vous passé."
            })

    def save(self, *args, **kwargs):
        if not self.room_id:
            self.room_id = uuid.uuid4().hex
        if not self.token:
            self.token = uuid.uuid4().hex + uuid.uuid4().hex
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Téléconsultation #{self.pk} — RDV {self.rendez_vous_id}"
