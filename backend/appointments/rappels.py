import logging
from datetime import timedelta

from django.conf import settings
from django.core.mail import send_mail
from django.utils import timezone

from .models import RendezVous

logger = logging.getLogger(__name__)

STATUTS_ELIGIBLES = (RendezVous.Statut.PLANIFIE, RendezVous.Statut.CONFIRME)


def construire_message_rappel(rdv):
    """Compose l'objet et le corps texte du courriel de rappel de rendez-vous."""
    date_locale = timezone.localtime(rdv.date_heure) if timezone.is_aware(rdv.date_heure) else rdv.date_heure
    medecin_user = rdv.medecin.utilisateur
    nom_medecin = (
        f"Dr. {medecin_user.last_name} {medecin_user.first_name}".strip()
        if medecin_user.last_name
        else f"Dr. {medecin_user.username}"
    )
    type_rdv = rdv.get_type_display()

    sujet = f"[{settings.CABINET_NOM}] Rappel de rendez-vous — {date_locale:%d/%m/%Y à %H:%M}"
    lignes = [
        f"Bonjour {rdv.patient.prenom} {rdv.patient.nom},".strip(),
        "",
        "Nous vous rappelons votre rendez-vous médical :",
        f"- Date et heure : {date_locale:%d/%m/%Y à %H:%M}",
        f"- Praticien : {nom_medecin}",
        f"- Type : {type_rdv}",
    ]
    if rdv.motif:
        lignes.append(f"- Motif : {rdv.motif}")
    lignes.extend([
        "",
        f"Lieu : {settings.CABINET_NOM} — {settings.CABINET_ADRESSE}",
        f"Contact : {settings.CABINET_TELEPHONE}",
        "",
        "Merci de prévenir le secrétariat en cas d'empêchement.",
    ])
    return sujet, "\n".join(lignes)


def envoyer_rappel_rendezvous(rdv, force=False, raise_on_error=False, maintenant=None):
    """
    Envoie un courriel de rappel pour un rendez-vous futur (Planifié ou Confirmé).
    Retourne (succes: bool, code: str).
    """
    now = maintenant or timezone.now()
    if rdv.statut not in STATUTS_ELIGIBLES:
        return False, "statut_ineligible"
    if rdv.date_heure <= now:
        return False, "rdv_passe"
    if not force and rdv.rappel_envoye_le is not None:
        return False, "deja_envoye"

    destinataire = rdv.patient.courriel_destinataire()
    if not destinataire:
        return False, "sans_email"

    sujet, message = construire_message_rappel(rdv)
    try:
        send_mail(sujet, message, settings.DEFAULT_FROM_EMAIL, [destinataire], fail_silently=False)
    except Exception:
        logger.exception("Échec de l'envoi du rappel de rendez-vous #%s", rdv.pk)
        if raise_on_error:
            raise
        return False, "erreur_envoi"

    rdv.rappel_envoye_le = now
    rdv.save(update_fields=['rappel_envoye_le'])
    return True, "envoye"


def envoyer_rappels_a_venir(heures=24, dry_run=False, maintenant=None):
    """
    Envoie les rappels pour tous les rendez-vous éligibles prévus dans les `heures` prochaines heures
    et qui n'ont pas encore reçu de rappel.
    """
    now = maintenant or timezone.now()
    limite = now + timedelta(hours=heures)

    queryset = (
        RendezVous.objects.filter(
            statut__in=STATUTS_ELIGIBLES,
            rappel_envoye_le__isnull=True,
            date_heure__gt=now,
            date_heure__lte=limite,
        )
        .select_related('patient', 'medecin__utilisateur')
        .order_by('date_heure')
    )

    bilan = {
        'eligibles': queryset.count(),
        'envoyes': 0,
        'sans_email': 0,
        'erreurs': 0,
        'dry_run': dry_run,
    }

    for rdv in queryset:
        if dry_run:
            if rdv.patient.courriel_destinataire():
                bilan['envoyes'] += 1
            else:
                bilan['sans_email'] += 1
            continue

        ok, code = envoyer_rappel_rendezvous(rdv, force=False, raise_on_error=False, maintenant=now)
        if ok:
            bilan['envoyes'] += 1
        elif code == 'sans_email':
            bilan['sans_email'] += 1
        else:
            bilan['erreurs'] += 1

    return bilan
