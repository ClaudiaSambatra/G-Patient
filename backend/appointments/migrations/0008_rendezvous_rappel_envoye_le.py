from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('appointments', '0007_alter_rendezvous_statut'),
    ]

    operations = [
        migrations.AddField(
            model_name='rendezvous',
            name='rappel_envoye_le',
            field=models.DateTimeField(blank=True, null=True),
        ),
    ]
