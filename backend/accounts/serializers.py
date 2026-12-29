from PIL import Image
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from rest_framework import serializers
from rest_framework.exceptions import AuthenticationFailed

from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from audit.journal import Action, enregistrer
from .models import Utilisateur, Medecin


class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        raw_username = (attrs.get('username') or '').strip()

        user = None
        if raw_username:
            user = Utilisateur.objects.filter(email__iexact=raw_username).first()
            if not user:
                user = Utilisateur.objects.filter(username__iexact=raw_username).first()

            if user:
                attrs['username'] = user.username

        request = self.context.get('request')
        try:
            data = super().validate(attrs)
        except AuthenticationFailed:
            # Le nom saisi est gardé tel quel : il révèle les essais sur des comptes inexistants
            enregistrer(request, Action.ECHEC_CONNEXION, 401, nom_utilisateur=raw_username)
            raise
        enregistrer(request, Action.CONNEXION, 200, utilisateur=self.user)
        return data

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        # Ajouter des informations utiles (rôle, etc.) dans le payload du token
        token['username'] = user.username
        token['role'] = user.role
        token['first_name'] = user.first_name
        token['last_name'] = user.last_name

        return token


class UtilisateurSerializer(serializers.ModelSerializer):
    """
    Sérialiseur complet pour l'affichage et la gestion des utilisateurs.
    """
    photo = serializers.SerializerMethodField()
    specialite = serializers.SerializerMethodField()
    numero_ordre = serializers.SerializerMethodField()

    class Meta:
        model = Utilisateur
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'role',
            'langue',
            'telephone',
            'photo',
            'specialite',
            'numero_ordre',
            'is_active',
            'is_staff',
            'is_superuser',
            'date_joined',
            'last_login',
        ]
        read_only_fields = ['id', 'is_staff', 'is_superuser', 'date_joined', 'last_login']

    def _medecin_profile(self, obj):
        return getattr(obj, 'medecin_profile', None) if obj.role == Utilisateur.Role.MEDECIN else None

    def get_specialite(self, obj):
        profile = self._medecin_profile(obj)
        return profile.specialite if profile else ''

    def get_numero_ordre(self, obj):
        profile = self._medecin_profile(obj)
        return profile.numero_ordre if profile else ''

    def get_photo(self, obj):
        if obj.photo:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.photo.url)
            return obj.photo.url
        return None


PROFIL_MEDECIN_FIELDS = ('specialite', 'numero_ordre')


def pop_profil_medecin(validated_data):
    """Extrait les champs du profil médecin des données validées de l'utilisateur."""
    return {
        field: validated_data.pop(field).strip()
        for field in PROFIL_MEDECIN_FIELDS
        if field in validated_data
    }


def enregistrer_profil_medecin(user, profil_medecin):
    """Enregistre spécialité et numéro d'ordre dans le profil Medecin (rôle MEDECIN uniquement)."""
    if user.role != Utilisateur.Role.MEDECIN or not profil_medecin:
        return
    Medecin.objects.update_or_create(utilisateur=user, defaults=profil_medecin)


class UtilisateurCreateSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour la création d'un utilisateur par un administrateur.
    Hache le mot de passe de manière sécurisée via create_user.
    """
    password = serializers.CharField(
        write_only=True,
        required=True,
        style={'input_type': 'password'},
        min_length=6,
        help_text="Mot de passe d'au moins 6 caractères"
    )
    specialite = serializers.CharField(write_only=True, required=False, allow_blank=True, max_length=100)
    numero_ordre = serializers.CharField(write_only=True, required=False, allow_blank=True, max_length=50)

    class Meta:
        model = Utilisateur
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'role',
            'langue',
            'telephone',
            'password',
            'is_active',
            'specialite',
            'numero_ordre',
        ]
        read_only_fields = ['id']

    def validate(self, attrs):
        # Mêmes règles que le changement de mot de passe (AUTH_PASSWORD_VALIDATORS).
        champs_utilisateur = {
            k: v for k, v in attrs.items()
            if k in ('username', 'email', 'first_name', 'last_name')
        }
        try:
            validate_password(attrs['password'], user=Utilisateur(**champs_utilisateur))
        except DjangoValidationError as err:
            raise serializers.ValidationError({"password": list(err.messages)})
        return attrs

    def create(self, validated_data):
        password = validated_data.pop('password')
        profil_medecin = pop_profil_medecin(validated_data)
        with transaction.atomic():
            user = Utilisateur.objects.create_user(password=password, **validated_data)
            enregistrer_profil_medecin(user, profil_medecin)
        return user


class UtilisateurUpdateSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour la mise à jour des informations d'un utilisateur existant.
    """
    specialite = serializers.CharField(write_only=True, required=False, allow_blank=True, max_length=100)
    numero_ordre = serializers.CharField(write_only=True, required=False, allow_blank=True, max_length=50)

    class Meta:
        model = Utilisateur
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'role',
            'langue',
            'telephone',
            'is_active',
            'specialite',
            'numero_ordre',
        ]
        read_only_fields = ['id', 'role']

    def update(self, instance, validated_data):
        profil_medecin = pop_profil_medecin(validated_data)
        with transaction.atomic():
            user = super().update(instance, validated_data)
            enregistrer_profil_medecin(user, profil_medecin)
        return user


class ResetPasswordSerializer(serializers.Serializer):
    """
    Sérialiseur pour la réinitialisation du mot de passe d'un utilisateur par l'administrateur.
    """
    new_password = serializers.CharField(
        write_only=True,
        required=True,
        min_length=6,
        style={'input_type': 'password'}
    )
    confirm_password = serializers.CharField(
        write_only=True,
        required=True,
        min_length=6,
        style={'input_type': 'password'}
    )

    def validate(self, attrs):
        if attrs['new_password'] != attrs['confirm_password']:
            raise serializers.ValidationError({"confirm_password": "Les mots de passe ne correspondent pas."})
        try:
            validate_password(attrs['new_password'], user=self.context.get('user'))
        except DjangoValidationError as err:
            raise serializers.ValidationError({"new_password": list(err.messages)})
        return attrs


class MedecinSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour la lecture des informations médecins.
    Idéal pour peupler les listes déroulantes de rendez-vous.
    """
    nom = serializers.CharField(source='utilisateur.last_name', read_only=True)
    prenom = serializers.CharField(source='utilisateur.first_name', read_only=True)
    email = serializers.CharField(source='utilisateur.email', read_only=True)
    absent_aujourdhui = serializers.BooleanField(read_only=True)

    class Meta:
        model = Medecin
        fields = ['id', 'nom', 'prenom', 'email', 'specialite', 'numero_ordre', 'date_absence', 'absent_aujourdhui']


def validate_photo_file(file):
    max_size = 2 * 1024 * 1024  # 2 Mo
    if file.size > max_size:
        raise serializers.ValidationError("La taille du fichier ne doit pas dépasser 2 Mo.")

    try:
        image = Image.open(file)
        image.verify()
    except Exception:
        raise serializers.ValidationError("Le fichier téléversé n'est pas une image valide.")

    file.seek(0)
    try:
        image = Image.open(file)
        img_format = (image.format or '').upper()
        allowed_formats = {'JPEG', 'PNG', 'WEBP'}
        if img_format not in allowed_formats:
            raise serializers.ValidationError(
                f"Format d'image non supporté ({img_format}). Seuls JPEG, PNG et WebP sont autorisés."
            )
    except serializers.ValidationError:
        raise
    except Exception:
        raise serializers.ValidationError("Impossible d'analyser le format de l'image.")
    finally:
        file.seek(0)

    return file


class UserProfileUpdateSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour la mise à jour par l'utilisateur connecté de son propre profil (PATCH /api/accounts/me/).
    Modifie uniquement first_name, last_name, telephone et photo.
    Refuse les modifications sur role, is_active, email, username, etc.
    """
    photo = serializers.ImageField(required=False, allow_null=True, validators=[validate_photo_file])

    class Meta:
        model = Utilisateur
        fields = ['first_name', 'last_name', 'telephone', 'photo', 'langue']

    def validate(self, attrs):
        forbidden_fields = {'role', 'is_active', 'email', 'username', 'is_staff', 'is_superuser', 'id'}
        sent_forbidden = forbidden_fields.intersection(self.initial_data.keys())
        if sent_forbidden:
            raise serializers.ValidationError({
                field: f"Le champ '{field}' est en lecture seule et ne peut pas être modifié."
                for field in sent_forbidden
            })
        return attrs

    def update(self, instance, validated_data):
        if 'photo' in validated_data:
            new_photo = validated_data.get('photo')
            if instance.photo and instance.photo != new_photo:
                instance.photo.delete(save=False)
        return super().update(instance, validated_data)


class ChangePasswordSerializer(serializers.Serializer):
    """
    Sérialiseur pour le changement sécurisé de mot de passe par l'utilisateur connecté.
    (POST /api/accounts/me/change-password/)
    """
    ancien_mot_de_passe = serializers.CharField(
        required=True,
        write_only=True,
        style={'input_type': 'password'}
    )
    nouveau_mot_de_passe = serializers.CharField(
        required=True,
        write_only=True,
        style={'input_type': 'password'}
    )
    confirmation = serializers.CharField(
        required=True,
        write_only=True,
        style={'input_type': 'password'}
    )

    def validate_ancien_mot_de_passe(self, value):
        request = self.context.get('request')
        user = request.user if request else None
        if not user or not user.check_password(value):
            raise serializers.ValidationError("L'ancien mot de passe est incorrect.")
        return value

    def validate(self, attrs):
        nouveau = attrs.get('nouveau_mot_de_passe')
        confirmation = attrs.get('confirmation')
        if nouveau != confirmation:
            raise serializers.ValidationError({"confirmation": "Les nouveaux mots de passe ne correspondent pas."})

        request = self.context.get('request')
        user = request.user if request else None
        try:
            validate_password(nouveau, user=user)
        except DjangoValidationError as err:
            raise serializers.ValidationError({"nouveau_mot_de_passe": list(err.messages)})

        return attrs

    def save(self, **kwargs):
        request = self.context.get('request')
        user = request.user
        new_password = self.validated_data['nouveau_mot_de_passe']
        user.set_password(new_password)
        user.save(update_fields=['password'])
        return user
