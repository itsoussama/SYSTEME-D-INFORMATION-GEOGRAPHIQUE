from rest_framework.serializers import ModelSerializer
from rest_framework import serializers
from ..models import (
    Region,
    Cercle,
    Batiments_administratif,
    Bdt_caidat,
    Bdt_centre,
    Bdt_commune,
    Province,
    Secteur_etab_edu,
    Secteurs,
    Service_etab_edu,
    Service_etab_sante,
    Service_exist_edu,
    Service_exist_sante,
    Etab_sante,
    Nature_etab_edu,
    Categorie_etab_edu,
    Type_etab_edu,
    Etab_education,
    Voirie,
    Voie_ferree,
    TypeVoirie,
    MilieuVoirie,
    EtatVoirie,
    NiveauVoirie,
    Douar,
    Reseau_hydro,
    TypeEtabSante,
    edu_changes,
)


class CommuneSerializers(ModelSerializer):

    class Meta:
        model = Bdt_commune
        fields = '__all__'


class SecteurEduSerializers(ModelSerializer):

    class Meta:
        model = Secteur_etab_edu
        fields = '__all__'


class NatureEtabEduSerializers(ModelSerializer):

    class Meta:
        model = Nature_etab_edu
        fields = '__all__'


class SecteurSerializers(serializers.ModelSerializer):
    # Secteur = serializers.RelatedField()

    class Meta:
        model = Secteurs
        fields = '__all__'


class CategorieEtabEduSerializers(ModelSerializer):
    class Meta:
        model = Categorie_etab_edu
        fields = '__all__'


class TypeEtabEduSerializers(ModelSerializer):
    class Meta:
        model = Type_etab_edu
        fields = '__all__'


class deleteEtabEduSerializers(ModelSerializer):
    class Meta:
        model = edu_changes
        fields = '__all__'


class EtabEduSerializers(serializers.ModelSerializer):
    # Code_secteur = SecteurSerializers()
    # Code_secteur = serializers.StringRelatedField(read_only=True)
    # Code_secteur = serializers.PrimaryKeyRelatedField(read_only=True)
    # Code_secteur = serializers.RelatedField(source='secteur', read_only=True)

    # Code_secteur = serializers.CharField(source='Secteur.Code_secteur')
    # Secteur_etab = SecteurEduSerializers()
    # Nature_etab = NatureEtabEduSerializers()
    # Categorie_etab = CategorieEtabEduSerializers()
    # Type_etab = TypeEtabEduSerializers()

    class Meta:
        model = Etab_education
        fields = '__all__'
