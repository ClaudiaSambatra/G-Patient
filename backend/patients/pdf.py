"""
Génération du dossier médical patient complet au format PDF A4 (Module 13).
"""
import io

from django.conf import settings
from django.db.models import Q
from django.utils import timezone
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

from appointments.models import RendezVous
from config.documents_pdf import (
    ALERTE, ENCRE, FILET, FOND, GRIS, MARQUE, date_longue, e, nom_medecin,
)

PAGE_A4 = A4
MARGE_A4 = 15 * mm
PADDING_CADRE = 6
LARGEUR_A4 = PAGE_A4[0] - 2 * MARGE_A4 - 2 * PADDING_CADRE

STYLES_A4 = {
    'cabinet': ParagraphStyle('a4_cabinet', fontName='Helvetica-Bold', fontSize=11.5, leading=14, textColor=MARQUE),
    'cabinet_sub': ParagraphStyle('a4_cabinet_sub', fontName='Helvetica', fontSize=8, leading=10, textColor=GRIS),
    'meta': ParagraphStyle('a4_meta', fontName='Helvetica-Bold', fontSize=9.5, leading=12, textColor=ENCRE,
                           alignment=TA_RIGHT),
    'meta_sub': ParagraphStyle('a4_meta_sub', fontName='Helvetica', fontSize=8, leading=10, textColor=GRIS,
                               alignment=TA_RIGHT),
    'titre': ParagraphStyle('a4_titre', fontName='Helvetica-Bold', fontSize=14, leading=18, textColor=MARQUE,
                            alignment=TA_CENTER, spaceBefore=2, spaceAfter=6),
    'section': ParagraphStyle('a4_section', fontName='Helvetica-Bold', fontSize=10.5, leading=13, textColor=MARQUE,
                              spaceBefore=8, spaceAfter=4),
    'etiquette': ParagraphStyle('a4_etiquette', fontName='Helvetica-Bold', fontSize=7, leading=9, textColor=GRIS),
    'valeur': ParagraphStyle('a4_valeur', fontName='Helvetica-Bold', fontSize=9.5, leading=12, textColor=ENCRE),
    'texte': ParagraphStyle('a4_texte', fontName='Helvetica', fontSize=9, leading=12, textColor=ENCRE),
    'detail': ParagraphStyle('a4_detail', fontName='Helvetica', fontSize=8, leading=10.5, textColor=GRIS),
    'alerte': ParagraphStyle('a4_alerte', fontName='Helvetica-Bold', fontSize=9, leading=12, textColor=ALERTE),
}


def _en_tete_dossier(patient, date_edition):
    gauche = [
        Paragraph(e(settings.CABINET_NOM), STYLES_A4['cabinet']),
        Paragraph(e(settings.CABINET_ADRESSE), STYLES_A4['cabinet_sub']),
        Paragraph(f"Tél. : {e(settings.CABINET_TELEPHONE)}", STYLES_A4['cabinet_sub']),
    ]
    droite = [
        Paragraph(f"DOSSIER N° PAT-{patient.id:05d}", STYLES_A4['meta']),
        Paragraph(f"Édité le {date_longue(date_edition)}", STYLES_A4['meta_sub']),
    ]
    tableau = Table([[gauche, droite]], colWidths=[LARGEUR_A4 * 0.6, LARGEUR_A4 * 0.4])
    tableau.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
    ]))
    return [
        tableau,
        Spacer(1, 2.5 * mm),
        HRFlowable(width='100%', thickness=1.4, color=MARQUE, spaceAfter=4 * mm),
        Paragraph("DOSSIER MÉDICAL PATIENT", STYLES_A4['titre']),
    ]


def _bloc_identite(patient):
    age_txt = f"{patient.age} ans" if patient.age is not None else "—"
    naissance = patient.date_naissance.strftime('%d/%m/%Y') if patient.date_naissance else "—"
    email = patient.courriel_destinataire() or "—"

    donnees = [
        [
            [Paragraph("NOM & PRÉNOM", STYLES_A4['etiquette']),
             Paragraph(f"{e(patient.nom)} {e(patient.prenom)}", STYLES_A4['valeur'])],
            [Paragraph("SEXE / ÂGE", STYLES_A4['etiquette']),
             Paragraph(f"{e(patient.get_sexe_display())} — {e(age_txt)}", STYLES_A4['texte'])],
            [Paragraph("GROUPE SANGUIN", STYLES_A4['etiquette']),
             Paragraph(e(patient.groupe_sanguin or "Non renseigné"), STYLES_A4['valeur'])],
        ],
        [
            [Paragraph("DATE DE NAISSANCE", STYLES_A4['etiquette']),
             Paragraph(e(naissance), STYLES_A4['texte'])],
            [Paragraph("TÉLÉPHONE / CONTACT", STYLES_A4['etiquette']),
             Paragraph(e(patient.contact or "—"), STYLES_A4['texte'])],
            [Paragraph("COURRIEL", STYLES_A4['etiquette']),
             Paragraph(e(email), STYLES_A4['texte'])],
        ],
        [
            [Paragraph("ADRESSE DE RÉSIDENCE", STYLES_A4['etiquette']),
             Paragraph(e(patient.adresse or "Non renseignée"), STYLES_A4['texte'])],
            '',
            '',
        ],
    ]
    tableau = Table(donnees, colWidths=[LARGEUR_A4 * 0.38, LARGEUR_A4 * 0.32, LARGEUR_A4 * 0.30])
    tableau.setStyle(TableStyle([
        ('SPAN', (0, 2), (2, 2)),
        ('BOX', (0, 0), (-1, -1), 0.75, FILET),
        ('INNERGRID', (0, 0), (-1, -1), 0.4, FILET),
        ('BACKGROUND', (0, 0), (-1, -1), FOND),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 7),
        ('RIGHTPADDING', (0, 0), (-1, -1), 7),
    ]))
    return [tableau, Spacer(1, 3 * mm)]


def _bloc_synthese_medicale(patient):
    elements = [Paragraph("Synthèse médicale", STYLES_A4['section'])]
    allergies = patient.allergies.strip() if patient.allergies else ""
    antecedents = patient.antecedents.strip() if patient.antecedents else ""

    cellule_allergies = [
        Paragraph("ALLERGIES SIGNALÉES", STYLES_A4['etiquette']),
        Paragraph(
            e(allergies).replace('\n', '<br/>') if allergies else "Aucune allergie connue",
            STYLES_A4['alerte'] if allergies else STYLES_A4['texte'],
        ),
    ]
    cellule_antecedents = [
        Paragraph("ANTÉCÉDENTS MÉDICAUX", STYLES_A4['etiquette']),
        Paragraph(
            e(antecedents).replace('\n', '<br/>') if antecedents else "Aucun antécédent particulier",
            STYLES_A4['texte'],
        ),
    ]
    tableau = Table([[cellule_allergies, cellule_antecedents]], colWidths=[LARGEUR_A4 * 0.45, LARGEUR_A4 * 0.55])
    tableau.setStyle(TableStyle([
        ('BOX', (0, 0), (-1, -1), 0.75, FILET),
        ('LINEAFTER', (0, 0), (0, -1), 0.75, FILET),
        ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#fef2f2') if allergies else FOND),
        ('BACKGROUND', (1, 0), (1, -1), FOND),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 7),
        ('RIGHTPADDING', (0, 0), (-1, -1), 7),
    ]))
    elements.extend([tableau, Spacer(1, 3 * mm)])
    return elements


def _formater_constantes(constantes):
    if not constantes:
        return ""
    morceaux = []
    if constantes.temperature is not None:
        morceaux.append(f"T° {constantes.temperature} °C")
    if constantes.poids is not None:
        morceaux.append(f"Poids {constantes.poids} kg")
    if constantes.taille is not None:
        morceaux.append(f"Taille {constantes.taille} cm")
    if constantes.tension_arterielle:
        morceaux.append(f"TA {constantes.tension_arterielle}")
    if getattr(constantes, 'frequence_cardiaque', None) is not None:
        morceaux.append(f"FC {constantes.frequence_cardiaque} bpm")
    return " · ".join(morceaux)


def _bloc_consultation(consult):
    date_txt = timezone.localtime(consult.date_consultation).strftime('%d/%m/%Y à %H:%M')
    praticien = nom_medecin(consult.medecin)
    lignes = [
        Paragraph(
            f"<b>{e(date_txt)}</b> — {e(praticien)} "
            f"<font color='#64748b'>({e(consult.motif or 'Consultation')})</font>",
            STYLES_A4['texte'],
        ),
    ]
    constantes_txt = _formater_constantes(getattr(consult, 'constantes', None))
    if constantes_txt:
        lignes.append(Paragraph(f"<b>Constantes :</b> {e(constantes_txt)}", STYLES_A4['detail']))
    if consult.observations:
        lignes.append(Paragraph(f"<b>Observations :</b> {e(consult.observations).replace(chr(10), '<br/>')}",
                                STYLES_A4['texte']))
    if consult.diagnostic:
        lignes.append(Paragraph(f"<b>Diagnostic :</b> {e(consult.diagnostic).replace(chr(10), '<br/>')}",
                                STYLES_A4['texte']))
    if consult.compte_rendu:
        lignes.append(Paragraph(f"<b>Compte rendu :</b> {e(consult.compte_rendu).replace(chr(10), '<br/>')}",
                                STYLES_A4['detail']))

    ordonnances = list(consult.ordonnances.all())
    if ordonnances:
        resumes_ord = []
        for ordonnance in ordonnances:
            lignes_meds = list(ordonnance.lignes.all())
            if lignes_meds:
                meds_txt = ", ".join(
                    " ".join(m for m in (lg.medicament, lg.dosage) if m) for lg in lignes_meds
                )
            else:
                meds_txt = ordonnance.medicaments or "—"
            resumes_ord.append(f"{ordonnance.numero or f'#{ordonnance.id}'} ({ordonnance.get_statut_display()}) : {meds_txt}")
        lignes.append(Paragraph(f"<b>Ordonnance(s) :</b> {e(' ; '.join(resumes_ord))}", STYLES_A4['detail']))

    examens = list(consult.demandes_examens.all())
    if examens:
        resumes_exam = []
        for demande in examens:
            noms = ", ".join(lg.nom_examen for lg in demande.lignes.all()) or "—"
            resumes_exam.append(f"{demande.numero or f'#{demande.id}'} ({demande.get_statut_display()}) : {noms}")
        lignes.append(Paragraph(f"<b>Examens :</b> {e(' ; '.join(resumes_exam))}", STYLES_A4['detail']))

    cadre = Table([[lignes]], colWidths=[LARGEUR_A4])
    cadre.setStyle(TableStyle([
        ('LINEBEFORE', (0, 0), (0, -1), 2.5, MARQUE),
        ('BOX', (0, 0), (-1, -1), 0.5, FILET),
        ('BACKGROUND', (0, 0), (-1, -1), colors.white),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 7),
    ]))
    return KeepTogether([cadre, Spacer(1, 2.5 * mm)])


def _consultations_visibles(patient, utilisateur):
    qs = patient.consultations.select_related(
        'medecin__medecin_profile', 'constantes'
    ).prefetch_related(
        'ordonnances__lignes',
        'demandes_examens__lignes',
    ).order_by('-date_consultation', '-id')

    if utilisateur and getattr(utilisateur, 'role', None) == 'MEDECIN' and not utilisateur.is_superuser:
        consult_origine_ids = RendezVous.objects.filter(
            medecin__utilisateur=utilisateur,
            type=RendezVous.Type.CONTROLE,
            consultation_origine__isnull=False,
        ).values_list('consultation_origine_id', flat=True)
        qs = qs.filter(Q(medecin=utilisateur) | Q(id__in=consult_origine_ids)).distinct()
    return list(qs)


def _bloc_documents(patient):
    documents = list(patient.documents.all().order_by('-date_depot'))
    elements = [Paragraph("Documents médicaux enregistrés", STYLES_A4['section'])]
    if not documents:
        elements.append(Paragraph("Aucun document médical joint à ce dossier.", STYLES_A4['detail']))
        return elements

    lignes = [[
        Paragraph("DOCUMENT", STYLES_A4['etiquette']),
        Paragraph("TYPE", STYLES_A4['etiquette']),
        Paragraph("DATE DE DÉPÔT", STYLES_A4['etiquette']),
    ]]
    for doc in documents:
        lignes.append([
            Paragraph(e(doc.nom), STYLES_A4['texte']),
            Paragraph(e(doc.type_document or "—"), STYLES_A4['detail']),
            Paragraph(timezone.localtime(doc.date_depot).strftime('%d/%m/%Y'), STYLES_A4['detail']),
        ])
    tableau = Table(lignes, colWidths=[LARGEUR_A4 * 0.50, LARGEUR_A4 * 0.30, LARGEUR_A4 * 0.20], repeatRows=1)
    tableau.setStyle(TableStyle([
        ('LINEBELOW', (0, 0), (-1, -1), 0.5, FILET),
        ('BACKGROUND', (0, 0), (-1, 0), FOND),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 4),
    ]))
    elements.append(tableau)
    return elements


def generer_dossier_patient_pdf(patient, utilisateur=None):
    """Assemble le dossier médical complet d'un patient au format PDF A4."""
    maintenant = timezone.now()
    numero_dossier = f"PAT-{patient.id:05d}"

    contenu = _en_tete_dossier(patient, maintenant)
    contenu += _bloc_identite(patient)
    contenu += _bloc_synthese_medicale(patient)

    consultations = _consultations_visibles(patient, utilisateur)
    contenu.append(Paragraph(f"Historique des consultations ({len(consultations)})", STYLES_A4['section']))
    if consultations:
        for consult in consultations:
            contenu.append(_bloc_consultation(consult))
    else:
        contenu.append(Paragraph("Aucune consultation enregistrée.", STYLES_A4['detail']))
        contenu.append(Spacer(1, 2 * mm))

    contenu += _bloc_documents(patient)

    def decorer(canvas, doc):
        canvas.saveState()
        canvas.setStrokeColor(FILET)
        gauche = MARGE_A4 + PADDING_CADRE
        droite = PAGE_A4[0] - MARGE_A4 - PADDING_CADRE
        canvas.line(gauche, 12 * mm, droite, 12 * mm)
        canvas.setFont('Helvetica', 7)
        canvas.setFillColor(GRIS)
        canvas.drawString(gauche, 8 * mm, "Document médical confidentiel — usage strictement professionnel.")
        canvas.drawRightString(droite, 8 * mm, f"{numero_dossier} — page {doc.page}")
        canvas.restoreState()

    tampon = io.BytesIO()
    doc = SimpleDocTemplate(
        tampon,
        pagesize=PAGE_A4,
        title=f"Dossier médical {patient.nom} {patient.prenom}",
        author=settings.CABINET_NOM,
        leftMargin=MARGE_A4,
        rightMargin=MARGE_A4,
        topMargin=12 * mm,
        bottomMargin=16 * mm,
    )
    doc.build(contenu, onFirstPage=decorer, onLaterPages=decorer)
    return tampon.getvalue()
