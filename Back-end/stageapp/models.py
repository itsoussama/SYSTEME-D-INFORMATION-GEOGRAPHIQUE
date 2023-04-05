from django.contrib.gis.db import models

# Create your models here.


class Region(models.Model):
    Code_region = models.CharField(max_length=20, primary_key=True, unique=True)
    Region_fr   = models.CharField(max_length=50)
    Region_ar   = models.CharField(max_length=50)
    Geom        = models.PolygonField(blank=True, null=True)

    @property
    def Region_fr(self):
        return self.place.Region_fr

    def __str__(self):
        return self.Region_fr


# class Region_V2(models.Model):
#     Code_region = models.CharField(max_length=20, primary_key=True)
#     Region_fr = models.CharField(max_length=50)
#     Region_ar = models.CharField(max_length=50)

#     @property
#     def Region_fr(self):
#         return self.place

#     def __str__(self):
#         return self.Region_fr


# class TestRgion(models.Model):
#     name = models.CharField(max_length=150)
#     place = models.ForeignKey(
#         Region_V2, related_name='places', related_query_name='place', on_delete=models.CASCADE)

    # @property
    # def Region_ar(self):
    #     return self.place.Region_fr


# class TestRgi(models.Model):
#     name = models.CharField(max_length=150)
#     place = models.ForeignKey(Region_V2, on_delete=models.CASCADE)

#     @property
#     def Region_ar(self):
#         return self.place.Region_ar


class Province(models.Model):
    Code_province = models.CharField(max_length=20, primary_key=True, unique=True)
    Code_region   = models.ForeignKey(Region, on_delete=models.CASCADE)
    Province_fr   = models.CharField("nom de province", max_length=50)
    Province_ar   = models.CharField("nom de province en arabe", max_length=50)
    Geom          = models.PolygonField(blank=True, null=True)


class Cercle(models.Model):
    Code_cercle     = models.CharField(max_length=20, primary_key=True, unique=True)
    Code_province   = models.ForeignKey(Province, on_delete=models.CASCADE)
    Cercle_fr       = models.CharField("nom de cercle", max_length=50)
    Cercle_ar       = models.CharField("nom de cercle en arabe", max_length=50)
    Geom            = models.PolygonField(blank=True, null=True)


class Bdt_commune(models.Model):
    Code_commune    = models.CharField(max_length=15, primary_key=True)
    Code_cercle     = models.ForeignKey(Cercle, on_delete=models.CASCADE)
    Commune_fr      = models.CharField("nom de commune", max_length=50)
    Commune_ar      = models.CharField("nom de commune en arabe", max_length=50)
    Milieu          = models.CharField("milieu commune", max_length=20, blank=True, null=True)
    Geom            = models.PolygonField(blank=True, null=True)


class Bdt_caidat(models.Model):
    Code_caidat     = models.CharField(max_length=15, primary_key=True, unique=True)
    Code_cercle     = models.ForeignKey(Cercle, on_delete=models.CASCADE)
    Caidat_fr       = models.CharField("nom de caidat", max_length=50)
    Caidat_ar       = models.CharField("nom de caidat en arabe", max_length=50)
    Limite          = models.MultiPointField(blank=True, null=True)

    def __str__(self):
        return self.Caidat_fr

class Batiments_administratif(models.Model):
    Type_batiment       = models.CharField(max_length=20)
    Code_caidat         = models.ForeignKey(Bdt_caidat, on_delete=models.CASCADE, blank=True, null=True)
    Code_commune        = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE, blank=True, null=True)
    Milieu              = models.CharField(max_length=20, blank=True, null=True)
    Lieu_siege          = models.CharField(max_length=100)
    Lieu_siege_statut   = models.CharField(max_length=100)
    Latitude            = models.IntegerField()
    Longitude           = models.IntegerField()
    Geom                = models.PointField(blank=True, null=True)


class Bdt_centre(models.Model):
    Code_caidat = models.ForeignKey(Bdt_caidat, on_delete=models.CASCADE, blank=True, null=True)
    Code_commune = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE, blank=True, null=True)
    Centre_fr = models.CharField("nom de centre", max_length=50)
    Centre_ar = models.CharField("nom de centre en arabe", max_length=50)
    Geom        = models.PointField(blank=True, null=True)

    def __str__(self):
        return self.Centre_fr


class Secteurs(models.Model):
    Code_secteur = models.CharField(max_length=15, primary_key=True)
    Secteur = models.CharField(max_length=30)
    Code_secteur_parent = models.ForeignKey('self', on_delete=models.CASCADE, blank=True, null=True)

    def __str__(self):
        return self.Secteur

# Etab education


class Secteur_etab_edu(models.Model):
    Secteur_edu = models.CharField(max_length=40)

    def __str__(self):
        return self.Secteur_edu


class Niveau_edu(models.Model):
    Niveau_edu = models.CharField(max_length=40)

    def __str__(self):
        return self.Niveau_edu
    
# class Nature_etab_edu(models.Model):
#     Nature_etab = models.CharField(max_length=40)

#     def __str__(self):
#         return self.Nature_etab


class Type_attachement(models.Model):
    Type_attachement = models.CharField(max_length=40)

    def __str__(self):
        return self.Type_attachement


class Type_enseignement(models.Model):
    Type_enseignement = models.CharField(max_length=40)

    def __str__(self):
        return self.Type_enseignement


# class Etab_education_test(models.Model):
#     Code_etab_edu = models.CharField(max_length=20, primary_key=True)
#     Code_gresa = models.CharField(max_length=10, unique=True)
#     Code_secteur = models.ForeignKey(
#         Secteurs, on_delete=models.CASCADE)
#     Etablissement_fr = models.CharField(max_length=100)
#     Etablissement_ar = models.CharField(max_length=100)
#     Secteur_etab = models.ForeignKey(
#         Secteur_etab_edu, related_name='SecteurEdu', on_delete=models.CASCADE)
#     Nature_etab = models.ForeignKey(
#         Nature_etab_edu, related_name='NatureEtab', on_delete=models.CASCADE)
#     Categorie_etab = models.ForeignKey(
#         Categorie_etab_edu, related_name='CategorieEtab', on_delete=models.CASCADE)
#     Type_etab = models.ForeignKey(
#         Type_etab_edu, related_name='TypeEtab', on_delete=models.CASCADE)
#     Fonctionne = models.CharField(max_length=3)
#     Nbr_enseignant_h = models.IntegerField()
#     Nbr_enseignant_f = models.IntegerField()
#     Nbr_inscrit_g = models.IntegerField()
#     Nbr_inscrit_f = models.IntegerField()
    # Geom              = models.GeometryField()


class Etab_education(models.Model):
    Code_etab_edu       = models.CharField(max_length=20, primary_key=True, unique=True)
    Code_gresa          = models.CharField(max_length=10, unique=True)
    Code_secteur        = models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    Code_commune        = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Etablissement_fr    = models.CharField(max_length=100)
    Etablissement_ar    = models.CharField(max_length=100)
    Secteur_etab        = models.ForeignKey(
        Secteur_etab_edu, on_delete=models.CASCADE)
    Niveau_education    = models.ForeignKey(Niveau_edu, on_delete=models.CASCADE)
    Type_attachement    = models.ForeignKey(
        Type_attachement, on_delete=models.CASCADE)
    Type_enseignement   = models.ForeignKey(Type_enseignement, on_delete=models.CASCADE, blank=True, null=True)
    Fonctionne          = models.CharField(max_length=3)
    Nbr_enseignant_h    = models.IntegerField()
    Nbr_enseignant_f    = models.IntegerField()
    Nbr_inscrit_g       = models.IntegerField()
    Nbr_inscrit_f       = models.IntegerField()
    Transport_g         = models.IntegerField()
    Transport_f         = models.IntegerField()
    Internat_g          = models.IntegerField()
    Internat_f          = models.IntegerField()
    Hebergement_g       = models.IntegerField()
    Hebergement_f       = models.IntegerField()
    Longitude           = models.IntegerField()
    Latitude            = models.IntegerField()
    Geom                = models.PointField(blank=True, null=True)

    def __str__(self):
        return self.Etablissement_fr

# Test


class Service_etab_edu(models.Model):
    Id_service_edu = models.CharField(max_length=10, primary_key=True, unique=True)
    Service_education = models.CharField(max_length=50)

    def __str__(self):
        return self.Service_education

class Service_exist_edu(models.Model):
    Code_etab_edu = models.ForeignKey(Etab_education, on_delete=models.CASCADE)
    Id_service_edu = models.ForeignKey(
        Service_etab_edu, on_delete=models.CASCADE)
    
    

# voirie


class TypeVoirie(models.Model):
    Type_voirie = models.CharField(max_length=50)

    def __str__(self):
        return self.Type_voirie


# class MilieuVoirie(models.Model):
#     Milieu_voirie = models.CharField(max_length=20)

#     def __str__(self):
#         return self.Type_voirie

class EtatVoirie(models.Model):
    Etat_voirie = models.CharField(max_length=20)

    def __str__(self):
        return self.Etat_voirie

class NiveauVoirie(models.Model):
    Niveau_voirie = models.CharField(max_length=20)

    def __str__(self):
        return self.Niveau_voirie

class Voirie(models.Model):
    Gid_voirie      = models.IntegerField(primary_key=True, unique=True)
    Code_secteur    = models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    Code_commune    = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Nom_voirie      = models.CharField(max_length=30)
    Nom_voirie_ar   = models.CharField(max_length=30)
    Type            = models.ForeignKey(TypeVoirie, on_delete=models.CASCADE)
    Milieu          = models.CharField(max_length=20)
    Etat            = models.ForeignKey(EtatVoirie, on_delete=models.CASCADE)
    Niveau          = models.ForeignKey(NiveauVoirie, on_delete=models.CASCADE)
    Geom            = models.MultiPointField(blank=True, null=True)


# voie ferree
class Voie_ferree(models.Model):
    Gid_voie_ferree = models.IntegerField(primary_key=True)
    Code_secteur    = models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    Code_commune    = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Nom_voie        = models.CharField(max_length=50)
    Type_voie       = models.CharField(max_length=20)
    Geom            = models.MultiPointField(blank=True, null=True)

    def __str__(self):
        return self.Nom_voie

# Douar et sous douar


class Douar(models.Model):
    Code_commune            = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Code_douar              = models.CharField(max_length=20, primary_key=True, unique=True)
    Code_douar_mere         = models.ForeignKey(
        'self', on_delete=models.CASCADE, blank=True, null=True)
    Nom_douar_fr            = models.CharField(max_length=100)
    Nom_douar_ar            = models.CharField(max_length=100)
    Type                    = models.CharField(max_length=20)
    Milieu                  = models.CharField(max_length=20)
    Caractere               = models.TextField()
    Population              = models.IntegerField()
    Menage                  = models.IntegerField()
    Total_menages_sd        = models.IntegerField()
    Type_douar              = models.CharField(max_length=20)
    Est_Chef_lieu_commune   = models.CharField(max_length=10)
    Est_Chef_lieu_cercle    = models.CharField(max_length=10)
    Est_Chef_lieu_caidat    = models.CharField(max_length=10)
    Longitude               = models.TextField()
    Latitude                = models.TextField()
    Geom                    = models.PolygonField(blank=True, null=True)

    def __str__(self):
        return self.Nom_douar_fr

# Reseau_hydro


class Reseau_hydro(models.Model):
    Gid_reseau_hydro        = models.IntegerField(primary_key=True, unique=True)
    Code_secteur            = models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    Code_commune            = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Nom_reseau_hydro        = models.CharField(max_length=50)
    Nom_reseau_hydro_ar     = models.CharField(max_length=50)
    Type_reseau_hydro       = models.CharField(max_length=50)
    classe                  = models.IntegerField()
    Geom                    = models.MultiPointField(blank=True, null=True)


# Etab sante

class TypeEtabSante(models.Model):
    Type_etab_sante = models.CharField(max_length=10)

    def __str__(self):
        return self.Type_etab_sante


class Etab_sante(models.Model):
    Code_secteur                = models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    Code_commune                = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Code_etab_sante             = models.CharField(max_length=20, primary_key=True)
    Etab_fr                     = models.CharField("nom etablissement", max_length=100)
    Etab_ar                     = models.CharField("nom etablissement arabe", max_length=100)
    Circonscription_sanitaire   = models.CharField(max_length=50)
    Type_etab                   = models.ForeignKey(TypeEtabSante, on_delete=models.CASCADE)
    Fonctionnel                 = models.CharField(max_length=5)
    Nbr_medecin                 = models.IntegerField()
    Nbr_infermier               = models.IntegerField()
    Nbr_sage_femme              = models.IntegerField()
    Longitude                   = models.TextField()
    Latitude                    = models.TextField()
    Geom                        = models.PointField(blank=True, null=True)


class Service_etab_sante(models.Model):
    Service_sante = models.CharField(max_length=50)

    def __str__(self):
        return self.Service_sante


class Service_exist_sante(models.Model):
    Id_service_sante    = models.ForeignKey(
        Service_etab_sante, on_delete=models.CASCADE)
    Code_etab_sante     = models.ForeignKey(Etab_sante, on_delete=models.CASCADE)


## mask_ocean

class Mask_ocean(models.Model):
    gid       = models.IntegerField(primary_key=True, unique=True)
    Geom      = models.PolygonField(blank=True, null=True)

## barrages

class Infrastructure_hydrolique(models.Model):
    gid         = models.IntegerField(primary_key=True, unique=True)
    Code_secteur= models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    osm_id      = models.CharField(max_length=15)
    code        = models.IntegerField()
    fclass      = models.CharField(max_length=20)
    name        = models.CharField(max_length=100, blank=True, null=True)
    name_ar     = models.CharField(max_length=100, blank=True, null=True)
    Geom        = models.PointField(blank=True, null=True)

