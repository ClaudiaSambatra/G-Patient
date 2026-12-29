from pathlib import Path

from rest_framework import serializers
from .models import Patient, DocumentMedical


class DocumentMedicalSerializer(serializers.ModelSerializer):
    class Meta:
        model = DocumentMedical
        fields = ['id', 'patient', 'nom', 'fichier', 'type_document', 'date_depot']
        read_only_fields = ['id', 'date_depot']

    def validate_fichier(self, fichier):
        """Accepte uniquement des PDF ou images usuels, limités à 10 Mio."""
        if fichier.size > 10 * 1024 * 1024:
            raise serializers.ValidationError("La taille maximale autorisée est de 10 Mo.")

        extension = Path(fichier.name).suffix.lower()
        signatures = {
            '.pdf': (b'%PDF-',),
            '.png': (b'\x89PNG\r\n\x1a\n',),
            '.jpg': (b'\xff\xd8\xff',),
            '.jpeg': (b'\xff\xd8\xff',),
        }
        fichier.seek(0)
        signature = fichier.read(8)
        fichier.seek(0)
        if extension not in signatures or not any(signature.startswith(s) for s in signatures[extension]):
            raise serializers.ValidationError("Formats acceptés : PDF, JPEG ou PNG.")
        return fichier


class PatientSerializer(serializers.ModelSerializer):
    # Expose la propriété @property age sous forme d'entier en lecture seule
    age = serializers.IntegerField(read_only=True)
    documents = DocumentMedicalSerializer(many=True, read_only=True)

    class Meta:
        model = Patient
        fields = [
            'id',
            'nom',
            'prenom',
            'sexe',
            'date_naissance',
            'age',
            'contact',
            'email',
            'adresse',
            'antecedents',
            'allergies',
            'groupe_sanguin',
            'documents',
            'date_creation',
            'date_modification',
        ]
        read_only_fields = ['id', 'age', 'date_creation', 'date_modification']
