from .api.serializers import deleteEtabEduSerializers
from django.db.models.signals import post_delete, pre_delete, pre_save, post_save
from .models import Etab_education, edu_changes
from django.dispatch import receiver


@receiver(pre_delete, sender=Etab_education)
def pre_delete_edu(sender, **kwargs):
    print('You will delete an education etab')


@receiver(post_delete, sender=Etab_education)
def delete_edu(sender, **kwargs):
    print('Save to delete ' + str(kwargs['origin'].Code_secteur))
    edu_changes.objects.create(
        Code_etab_edu=kwargs['origin'].Code_etab_edu, Code_gresa=kwargs['origin'].Code_gresa,
        secteur=kwargs['origin'].Code_secteur, Etablissement_fr=kwargs['origin'].Etablissement_fr,
        Etablissement_ar=kwargs['origin'].Etablissement_ar, Secteur_etab=kwargs['origin'].Secteur_etab,
        Nature_etab=kwargs['origin'].Nature_etab, Categorie_etab=kwargs['origin'].Categorie_etab,
        Type_etab=kwargs['origin'].Type_etab, Fonctionne=kwargs['origin'].Fonctionne,
        Nbr_enseignant_h=kwargs['origin'].Nbr_enseignant_h, Nbr_enseignant_f=kwargs['origin'].Nbr_enseignant_f,
        Nbr_inscrit_g=kwargs['origin'].Nbr_inscrit_g, Nbr_inscrit_f=kwargs['origin'].Nbr_inscrit_f,
        action='delete'
    )


@receiver(pre_save, sender=Etab_education)
def pre_add_edu(sender, update_fields, **kwargs):
    print('You will insert new education etab')


@receiver(post_save, sender=Etab_education)
def add_edu(sender, created, **kwargs):
    if created:
        edu_changes.objects.create(
            Code_etab_edu=kwargs['instance'].Code_etab_edu, Code_gresa=kwargs['instance'].Code_gresa,
            secteur=kwargs['instance'].Code_secteur, Etablissement_fr=kwargs['instance'].Etablissement_fr,
            Etablissement_ar=kwargs['instance'].Etablissement_ar, Secteur_etab=kwargs['instance'].Secteur_etab,
            Nature_etab=kwargs['instance'].Nature_etab, Categorie_etab=kwargs['instance'].Categorie_etab,
            Type_etab=kwargs['instance'].Type_etab, Fonctionne=kwargs['instance'].Fonctionne,
            Nbr_enseignant_h=kwargs['instance'].Nbr_enseignant_h, Nbr_enseignant_f=kwargs['instance'].Nbr_enseignant_f,
            Nbr_inscrit_g=kwargs['instance'].Nbr_inscrit_g, Nbr_inscrit_f=kwargs['instance'].Nbr_inscrit_f,
            action='add'
        )
    else:
        edu_changes.objects.create(
            Code_etab_edu=kwargs['instance'].Code_etab_edu, Code_gresa=kwargs['instance'].Code_gresa,
            secteur=kwargs['instance'].Code_secteur, Etablissement_fr=kwargs['instance'].Etablissement_fr,
            Etablissement_ar=kwargs['instance'].Etablissement_ar, Secteur_etab=kwargs['instance'].Secteur_etab,
            Nature_etab=kwargs['instance'].Nature_etab, Categorie_etab=kwargs['instance'].Categorie_etab,
            Type_etab=kwargs['instance'].Type_etab, Fonctionne=kwargs['instance'].Fonctionne,
            Nbr_enseignant_h=kwargs['instance'].Nbr_enseignant_h, Nbr_enseignant_f=kwargs['instance'].Nbr_enseignant_f,
            Nbr_inscrit_g=kwargs['instance'].Nbr_inscrit_g, Nbr_inscrit_f=kwargs['instance'].Nbr_inscrit_f,
            action='update'
        )
