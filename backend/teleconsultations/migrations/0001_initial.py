import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = [
        ('accounts', '0007_utilisateur_langue'),
        ('appointments', '0008_rendezvous_rappel_envoye_le'),
    ]

    operations = [
        migrations.CreateModel(
            name='Teleconsultation',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('room_id', models.CharField(editable=False, max_length=64, unique=True)),
                ('token', models.CharField(editable=False, max_length=64, unique=True)),
                ('statut', models.CharField(choices=[('PLANIFIEE', 'Planifiée'), ('EN_COURS', 'En cours'), ('TERMINEE', 'Terminée'), ('ANNULEE', 'Annulée')], db_index=True, default='PLANIFIEE', max_length=16)),
                ('notes', models.TextField(blank=True, default='')),
                ('date_creation', models.DateTimeField(auto_now_add=True)),
                ('date_debut', models.DateTimeField(blank=True, null=True)),
                ('date_fin', models.DateTimeField(blank=True, null=True)),
                ('creee_par', models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name='teleconsultations_creees', to=settings.AUTH_USER_MODEL)),
                ('rendez_vous', models.OneToOneField(on_delete=django.db.models.deletion.PROTECT, related_name='teleconsultation', to='appointments.rendezvous')),
            ],
            options={
                'verbose_name': 'Téléconsultation',
                'verbose_name_plural': 'Téléconsultations',
                'ordering': ['rendez_vous__date_heure'],
            },
        ),
    ]
