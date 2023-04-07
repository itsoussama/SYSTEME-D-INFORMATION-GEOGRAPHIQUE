from .api.serializers import deleteEtabEduSerializers
from django.db.models.signals import post_delete, pre_delete, pre_save, post_save
from .models import Etab_education_test, edu_changes
from django.dispatch import receiver


@receiver(pre_delete, sender=Etab_education_test)
def pre_delete_edu(sender, **kwargs):
    print('You will delete an education etab')


@receiver(post_delete, sender=Etab_education_test)
def delete_edu(sender, **kwargs):
    print('Save to delete ' + str(kwargs['origin'].Code_secteur))
    edu_changes.objects.create(
        Code_etab_edu=kwargs['origin'].Code_etab_edu, Code_gresa=kwargs['origin'].Code_gresa,
        secteur=kwargs['origin'].Code_secteur, Etablissement_fr=kwargs['origin'].Etablissement_fr,
        Etablissement_ar=kwargs['origin'].Etablissement_ar, Secteur_etab=kwargs['origin'].Secteur_etab,
        Nature_etab=kwargs['origin'].Nature_etab, Categorie_etab=kwargs['origin'].Categorie_etab,
        Type_etab=kwargs['origin'].Type_etab, Fonctionne=kwargs['origin'].Fonctionne,
        Nbr_enseignant_h=kwargs['origin'].Nbr_enseignant_h, Nbr_enseignant_f=kwargs['origin'].Nbr_enseignant_f,
        Nbr_inscrit_g=kwargs['origin'].Nbr_inscrit_g, Nbr_inscrit_f=kwargs['origin'].Nbr_inscrit_f
    )
