from django.contrib import admin
from .models import (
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
    Niveau_edu,
    Type_attachement,
    Type_enseignement,
    Etab_education,
    Voirie,
    Voie_ferree,
    TypeVoirie,
    EtatVoirie,
    NiveauVoirie,
    Douar,
    Reseau_hydro,
    TypeEtabSante,
    # Etab_education_test,
    # Region_V2,
    # TestRgi,
    # TestRgion
)

admin.site.register(Region)
admin.site.register(Cercle)
admin.site.register(Batiments_administratif)
admin.site.register(Bdt_caidat)
admin.site.register(Bdt_centre)
admin.site.register(Bdt_commune)
admin.site.register(Province)
admin.site.register(Secteurs)
admin.site.register(Service_etab_edu)
admin.site.register(Service_exist_edu)
admin.site.register(Service_etab_sante)
admin.site.register(Service_exist_sante)
admin.site.register(Secteur_etab_edu)
admin.site.register(Etab_sante)
admin.site.register(Niveau_edu)
admin.site.register(Type_attachement)
admin.site.register(Type_enseignement)
admin.site.register(Etab_education)
admin.site.register(Voirie)
admin.site.register(Voie_ferree)
admin.site.register(TypeVoirie)
admin.site.register(EtatVoirie)
admin.site.register(NiveauVoirie)
admin.site.register(Douar)
admin.site.register(Reseau_hydro)
admin.site.register(TypeEtabSante)
# admin.site.register(Etab_education_test)
# admin.site.register(Region_V2)
# admin.site.register(TestRgi)
# admin.site.register(TestRgion)
