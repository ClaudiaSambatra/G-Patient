from datetime import date, datetime, timedelta

import pytest
from django.utils import timezone
from rest_framework.test import APIClient
from rest_framework import status

from accounts.models import Medecin, Utilisateur
from appointments.models import RendezVous
from consultations.models import ConstantesVitales, Consultation
from .models import Patient


@pytest.mark.django_db
class TestPatientAPI:
    def setup_method(self):
        self.client = APIClient()
        self.user = Utilisateur.objects.create_user(
            username="secretaire1", password="motdepasse123", role=Utilisateur.Role.SECRETAIRE
        )
        self.client.force_authenticate(user=self.user)

    def test_creer_patient(self):
        payload = {
            "nom": "Rakoto",
            "prenom": "Jean",
            "date_naissance": "1990-05-12",
            "contact": "034 00 000 00",
        }
        response = self.client.post("/api/patients/", payload)
        assert response.status_code == status.HTTP_201_CREATED
        assert Patient.objects.count() == 1

    def test_creer_patient_sans_contact(self):
        payload = {
            "nom": "Rasoa",
            "prenom": "Jeanne",
            "date_naissance": "1995-02-10",
        }
        response = self.client.post("/api/patients/", payload)
        assert response.status_code == status.HTTP_201_CREATED
        assert response.data["contact"] == ""

    def test_lister_patients(self):
        Patient.objects.create(
            nom="Rasoa", prenom="Marie", date_naissance=date(1985, 1, 1), contact="034 11 111 11"
        )
        response = self.client.get("/api/patients/")
        assert response.status_code == status.HTTP_200_OK
        assert response.data["count"] == 1


@pytest.mark.django_db
class TestPatientPermissions:
    def setup_method(self):
        self.client = APIClient()
        self.patient = Patient.objects.create(
            nom="Rabe", prenom="Paul", date_naissance=date(1980, 3, 15), contact="034 22 222 22"
        )

    def test_secretaire_ne_peut_pas_supprimer(self):
        secretaire = Utilisateur.objects.create_user(
            username="secretaire2", password="motdepasse123", role=Utilisateur.Role.SECRETAIRE
        )
        self.client.force_authenticate(user=secretaire)
        response = self.client.delete(f"/api/patients/{self.patient.id}/")
        assert response.status_code == status.HTTP_403_FORBIDDEN

    def test_admin_peut_supprimer(self):
        admin = Utilisateur.objects.create_user(
            username="admin2", password="motdepasse123", role=Utilisateur.Role.ADMIN
        )
        self.client.force_authenticate(user=admin)
        response = self.client.delete(f"/api/patients/{self.patient.id}/")
        assert response.status_code == status.HTTP_204_NO_CONTENT


@pytest.mark.django_db
class TestPatientRechercheAvanceeEtPdf:
    """Tests des modules 13 (export PDF dossier) et 14 (recherche multicritères)."""

    def setup_method(self):
        self.client = APIClient()
        self.secretaire = Utilisateur.objects.create_user(
            username="sec_search", password="motdepasse123", role=Utilisateur.Role.SECRETAIRE
        )
        self.med1_user = Utilisateur.objects.create_user(
            username="med_search_1", password="motdepasse123", role=Utilisateur.Role.MEDECIN,
            last_name="Rabe", first_name="Hery",
        )
        self.med2_user = Utilisateur.objects.create_user(
            username="med_search_2", password="motdepasse123", role=Utilisateur.Role.MEDECIN,
            last_name="Randria", first_name="Soa",
        )
        self.med1, _ = Medecin.objects.get_or_create(
            utilisateur=self.med1_user, defaults={"specialite": "Généraliste"}
        )
        self.med2, _ = Medecin.objects.get_or_create(
            utilisateur=self.med2_user, defaults={"specialite": "Cardiologue"}
        )

        self.p_diabete = Patient.objects.create(
            nom="Rakoto", prenom="Jean", sexe="M", date_naissance=date(1980, 5, 10),
            groupe_sanguin="O+", contact="034 11 222 33", email="jean.rakoto@example.mg",
            antecedents="Diabète de type 2", allergies="Pénicilline",
        )
        self.p_hta = Patient.objects.create(
            nom="Rasoa", prenom="Marie", sexe="F", date_naissance=date(1975, 8, 20),
            groupe_sanguin="A+", contact="034 44 555 66",
            antecedents="",
        )
        # Deux consultations pour p_diabete (pour vérifier .distinct() et les bornes de dates)
        Consultation.objects.create(
            patient=self.p_diabete, medecin=self.med1_user,
            date_consultation=timezone.make_aware(datetime(2026, 10, 5, 9, 0)),
            motif="Suivi glycémie", observations="RAS", diagnostic="Diabète équilibré",
        )
        c2 = Consultation.objects.create(
            patient=self.p_diabete, medecin=self.med1_user,
            date_consultation=timezone.make_aware(datetime(2026, 11, 15, 10, 0)),
            motif="Bilan", observations="TA 13/8", diagnostic="Hyperglycémie modérée",
        )
        ConstantesVitales.objects.create(consultation=c2, temperature="37.0", poids="72.50")

        Consultation.objects.create(
            patient=self.p_hta, medecin=self.med2_user,
            date_consultation=timezone.make_aware(datetime(2026, 11, 20, 14, 0)),
            motif="Céphalées", observations="TA 160/95", diagnostic="Hypertension artérielle",
        )
        RendezVous.objects.create(
            patient=self.p_hta, medecin=self.med2,
            date_heure=timezone.now() + timedelta(days=2),
        )

    def test_filtres_multicriteres_patients(self):
        self.client.force_authenticate(user=self.secretaire)

        # Pathologie : cherche à la fois dans antécédents et diagnostics, sans doublons
        res_patho = self.client.get("/api/patients/", {"pathologie": "Hypertension"})
        assert res_patho.status_code == status.HTTP_200_OK
        assert [p["id"] for p in res_patho.data["results"]] == [self.p_hta.id]

        res_diab = self.client.get("/api/patients/", {"pathologie": "Diabète"})
        assert res_diab.data["count"] == 1
        assert res_diab.data["results"][0]["id"] == self.p_diabete.id

        # Médecin
        res_med = self.client.get("/api/patients/", {"medecin": self.med2.id})
        assert [p["id"] for p in res_med.data["results"]] == [self.p_hta.id]

        # Sexe & groupe sanguin
        res_gs = self.client.get("/api/patients/", {"sexe": "M", "groupe_sanguin": "O+"})
        assert [p["id"] for p in res_gs.data["results"]] == [self.p_diabete.id]

        # Recherche par email
        res_mail = self.client.get("/api/patients/", {"search": "jean.rakoto@example.mg"})
        assert [p["id"] for p in res_mail.data["results"]] == [self.p_diabete.id]

        # Période ciblée sur octobre 2026 : p_diabete a une consultation en octobre,
        # p_hta n'en a qu'en novembre (mais a été créé aujourd'hui, donc testons un mois passé vide)
        res_date_oct = self.client.get("/api/patients/", {
            "date_debut": "2026-10-01", "date_fin": "2026-10-31",
        })
        assert [p["id"] for p in res_date_oct.data["results"]] == [self.p_diabete.id]

        res_date_vide = self.client.get("/api/patients/", {
            "date_debut": "2025-01-01", "date_fin": "2025-01-31",
        })
        assert res_date_vide.data["count"] == 0

    def test_export_pdf_dossier_patient(self):
        self.client.force_authenticate(user=self.secretaire)
        res = self.client.get(f"/api/patients/{self.p_diabete.id}/pdf/")
        assert res.status_code == status.HTTP_200_OK
        assert res["Content-Type"] == "application/pdf"
        assert res.content.startswith(b"%PDF-")

    def test_export_pdf_cloisonnement_medecin(self):
        from patients.pdf import _consultations_visibles

        # med2 n'a aucune consultation ni suivi pour p_diabete : il ne doit pas voir celles de med1
        visibles_med2 = _consultations_visibles(self.p_diabete, self.med2_user)
        assert visibles_med2 == []

        visibles_med1 = _consultations_visibles(self.p_diabete, self.med1_user)
        assert len(visibles_med1) == 2

        self.client.force_authenticate(user=self.med2_user)
        res = self.client.get(f"/api/patients/{self.p_diabete.id}/pdf/")
        assert res.status_code == status.HTTP_200_OK
        assert res.content.startswith(b"%PDF-")
