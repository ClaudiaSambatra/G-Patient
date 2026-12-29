from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('accounts', '0006_medecin_date_absence'),
    ]

    operations = [
        migrations.AddField(
            model_name='utilisateur',
            name='langue',
            field=models.CharField(
                choices=[('fr', 'Français'), ('mg', 'Malagasy'), ('en', 'English')],
                default='fr',
                max_length=5,
            ),
        ),
    ]
