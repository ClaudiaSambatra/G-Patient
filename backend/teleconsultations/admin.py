from django.contrib import admin

from .models import Teleconsultation


@admin.register(Teleconsultation)
class TeleconsultationAdmin(admin.ModelAdmin):
    list_display = ('id', 'rendez_vous', 'statut', 'date_creation', 'date_debut', 'date_fin')
    list_filter = ('statut',)
    search_fields = ('rendez_vous__patient__nom', 'rendez_vous__patient__prenom')
    readonly_fields = ('room_id', 'token', 'date_creation', 'date_debut', 'date_fin')
