from django.core.management.base import BaseCommand

from appointments.rappels import envoyer_rappels_a_venir


class Command(BaseCommand):
    help = "Envoie les rappels par courriel pour les rendez-vous prévus dans les prochaines heures."

    def add_arguments(self, parser):
        parser.add_argument(
            '--heures',
            type=int,
            default=24,
            help="Fenêtre horaire à venir (en heures, par défaut 24).",
        )
        parser.add_argument(
            '--dry-run',
            action='store_true',
            help="Simule l'opération sans envoyer d'e-mail ni modifier la base.",
        )

    def handle(self, *args, **options):
        heures = max(1, options['heures'])
        dry_run = options['dry_run']
        bilan = envoyer_rappels_a_venir(heures=heures, dry_run=dry_run)
        prefixe = "[Simulation] " if dry_run else ""
        self.stdout.write(
            self.style.SUCCESS(
                f"{prefixe}Rappels traités (fenêtre {heures}h) : "
                f"{bilan['envoyes']} envoyé(s), "
                f"{bilan['sans_email']} sans e-mail, "
                f"{bilan['erreurs']} erreur(s) "
                f"sur {bilan['eligibles']} rendez-vous éligible(s)."
            )
        )
