from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('patients', '0004_alter_patient_contact'),
    ]

    operations = [
        migrations.AddField(
            model_name='patient',
            name='email',
            field=models.EmailField(
                blank=True,
                default='',
                help_text='Adresse courriel pour les rappels de rendez-vous',
                max_length=254,
            ),
        ),
    ]
