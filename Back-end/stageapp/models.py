from django.contrib.gis.db import models

# Create your models here.


class Region(models.Model):
    Code_region = models.CharField(max_length=20, primary_key=True)
    Region_fr = models.CharField(max_length=50)
    Region_ar = models.CharField(max_length=50)
    # Geom        = models.GeometryField()

    @property
    def Region_fr(self):
        return self.place.Region_fr

    def __str__(self):
        return self.Region_fr


class Region_V2(models.Model):
    Code_region = models.CharField(max_length=20, primary_key=True)
    Region_fr = models.CharField(max_length=50)
    Region_ar = models.CharField(max_length=50)

    @property
    def Region_fr(self):
        return self.place

    def __str__(self):
        return self.Region_fr


class TestRgion(models.Model):
    name = models.CharField(max_length=150)
    place = models.ForeignKey(
        Region_V2, related_name='places', related_query_name='place', on_delete=models.CASCADE)

    # @property
    # def Region_ar(self):
    #     return self.place.Region_fr


class TestRgi(models.Model):
    name = models.CharField(max_length=150)
    place = models.ForeignKey(Region_V2, on_delete=models.CASCADE)

    @property
    def Region_ar(self):
        return self.place.Region_ar


class Province(models.Model):
<<<<<<< HEAD
    Code_province   = models.CharField(max_length=20, primary_key= True)
    Code_region     = models.ForeignKey(Region, on_delete=models.CASCADE)
    Province_fr     = models.CharField("nom de province",max_length=50)
    Province_ar     = models.CharField("nom de province en arabe",max_length=50)

    #GeoDjango
    Geom            = models.MultiPolygonField()
=======
    Code_province = models.CharField(max_length=20, primary_key=True)
    Code_region = models.ForeignKey(Region, on_delete=models.CASCADE)
    Province_fr = models.CharField("nom de province", max_length=50)
    Province_ar = models.CharField("nom de province en arabe", max_length=50)
    # Geom          = models.GeometryField()
>>>>>>> origin/laananihamza


class Cercle(models.Model):
<<<<<<< HEAD
    Code_cercle     = models.CharField(max_length=20, primary_key=True)
    Code_province   = models.ForeignKey(Province, on_delete=models.CASCADE)
    Cercle_fr       = models.CharField("nom de cercle",max_length=50)
    Cercle_ar       = models.CharField("nom de cercle en arabe",max_length=50)
    Geom            = models.MultiPlygonField()


class Bdt_commune(models.Model):
    Code_commune    = models.CharField(max_length=15, primary_key=True)
    Code_cercle     = models.ForeignKey(Cercle, on_delete=models.CASCADE)
    Commune_fr      = models.CharField("nom de commune",max_length=50)
    Commune_ar      = models.CharField("nom de commune en arabe",max_length=50)
    Milieu          = models.CharField("milieu commune",max_length=20)    
    Geom            = models.MultiPlygonField()
=======
    Code_cercle = models.CharField(max_length=20, primary_key=True)
    Code_province = models.ForeignKey(Province, on_delete=models.CASCADE)
    Cercle_fr = models.CharField("nom de cercle", max_length=50)
    Cercle_ar = models.CharField("nom de cercle en arabe", max_length=50)
    # Geom          = models.GeometryField()


class Bdt_commune(models.Model):
    Code_commune = models.CharField(max_length=15, primary_key=True)
    Code_cercle = models.ForeignKey(Cercle, on_delete=models.CASCADE)
    Commune_fr = models.CharField("nom de commune", max_length=50)
    Commune_ar = models.CharField("nom de commune en arabe", max_length=50)
    Milieu = models.CharField("milieu commune", max_length=20)
    # Geom          = models.GeometryField()
>>>>>>> origin/laananihamza


class Bdt_caidat(models.Model):
    Code_caidat = models.CharField(max_length=15)
    Code_cercle = models.ForeignKey(Cercle, on_delete=models.CASCADE)
    Caidat_fr = models.CharField("nom de caidat", max_length=50)
    Caidat_ar = models.CharField("nom de caidat en arabe", max_length=50)
    # Limite          = models.GeometryField()


class Batiments_administratif(models.Model):
    Type_batiment = models.CharField(max_length=20)
    Code_caidat = models.ForeignKey(Bdt_caidat, on_delete=models.CASCADE)
    Code_commune = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Milieu = models.CharField(max_length=20)
    Lieu_siege = models.CharField(max_length=100)
    Lieu_siege_statut = models.CharField(max_length=100)
    Latitude = models.TextField()
    Longitude = models.TextField()


class Bdt_centre(models.Model):
    Code_caidat = models.ForeignKey(Bdt_caidat, on_delete=models.CASCADE)
    Code_commune = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Centre_fr = models.CharField("nom de centre", max_length=50)
    Centre_ar = models.CharField("nom de centre en arabe", max_length=50)

    def __str__(self):
        return self.Centre_fr


class Secteurs(models.Model):
    Code_secteur = models.CharField(max_length=15, primary_key=True)
    Secteur = models.CharField(max_length=30)
    Code_secteur_parent = models.ForeignKey('self', on_delete=models.CASCADE)

    def __str__(self):
        return self.Secteur

# Etab education


class Secteur_etab_edu(models.Model):
    Secteur_edu = models.CharField(max_length=40)

    def __str__(self):
        return self.Secteur_edu


class Nature_etab_edu(models.Model):
    Nature_etab = models.CharField(max_length=40)

    def __str__(self):
        return self.Nature_etab


class Categorie_etab_edu(models.Model):
    Categorie_etab = models.CharField(max_length=40)

    def __str__(self):
        return self.Categorie_etab


class Type_etab_edu(models.Model):
    Type_etab = models.CharField(max_length=40)

<<<<<<< HEAD
class Etab_education(models.Model):
    Code_etab_edu      = models.CharField(max_length=20, primary_key=True)
    Code_gresa         = models.CharField(max_length=10, unique=True)
    Code_secteur       = models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    Code_commune       = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Etablissement_fr   = models.CharField(max_length=100)
    Etablissement_ar   = models.CharField(max_length=100)
    Secteur_etab       = models.ForeignKey(Secteur_etab_edu, on_delete=models.CASCADE)
    Nature_etab        = models.ForeignKey(Nature_etab_edu, on_delete=models.CASCADE)
    Categorie_etab     = models.ForeignKey(Categorie_etab_edu, on_delete=models.CASCADE)
    Type_etab          = models.ForeignKey(Type_etab_edu, on_delete=models.CASCADE)
    Fonctionne         = models.CharField(max_length=3)
    Nbr_enseignant_h   = models.IntegerField()
    Nbr_enseignant_f   = models.IntegerField()
    Nbr_inscrit_g      = models.IntegerField()
    Nbr_inscrit_f      = models.IntegerField()
    Transport_g        = models.IntegerField()
    Transport_f        = models.IntegerField()
    Internat_g         = models.IntegerField()
    Internat_f         = models.IntegerField()
    Hebergement_g      = models.IntegerField()
    Hebergement_f      = models.IntegerField()
    Longitude          = models.TextField()
    Latitude           = models.TextField()
    Geom                = models.PointField()
=======
    def __str__(self):
        return self.Type_etab


class Etab_education_test(models.Model):
    Code_etab_edu = models.CharField(max_length=20, primary_key=True)
    Code_gresa = models.CharField(max_length=10, unique=True)
    Code_secteur = models.ForeignKey(
        Secteurs, on_delete=models.CASCADE)
    Etablissement_fr = models.CharField(max_length=100)
    Etablissement_ar = models.CharField(max_length=100)
    Secteur_etab = models.ForeignKey(
        Secteur_etab_edu, related_name='SecteurEdu', on_delete=models.CASCADE)
    Nature_etab = models.ForeignKey(
        Nature_etab_edu, related_name='NatureEtab', on_delete=models.CASCADE)
    Categorie_etab = models.ForeignKey(
        Categorie_etab_edu, related_name='CategorieEtab', on_delete=models.CASCADE)
    Type_etab = models.ForeignKey(
        Type_etab_edu, related_name='TypeEtab', on_delete=models.CASCADE)
    Fonctionne = models.CharField(max_length=3)
    Nbr_enseignant_h = models.IntegerField()
    Nbr_enseignant_f = models.IntegerField()
    Nbr_inscrit_g = models.IntegerField()
    Nbr_inscrit_f = models.IntegerField()
    # Geom              = models.GeometryField()
>>>>>>> origin/laananihamza


class Etab_education(models.Model):
    Code_etab_edu = models.CharField(max_length=20, primary_key=True)
    Code_gresa = models.CharField(max_length=10, unique=True)
    Code_secteur = models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    Code_commune = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Etablissement_fr = models.CharField(max_length=100)
    Etablissement_ar = models.CharField(max_length=100)
    Secteur_etab = models.ForeignKey(
        Secteur_etab_edu, on_delete=models.CASCADE)
    Nature_etab = models.ForeignKey(Nature_etab_edu, on_delete=models.CASCADE)
    Categorie_etab = models.ForeignKey(
        Categorie_etab_edu, on_delete=models.CASCADE)
    Type_etab = models.ForeignKey(Type_etab_edu, on_delete=models.CASCADE)
    Fonctionne = models.CharField(max_length=3)
    Nbr_enseignant_h = models.IntegerField()
    Nbr_enseignant_f = models.IntegerField()
    Nbr_inscrit_g = models.IntegerField()
    Nbr_inscrit_f = models.IntegerField()
    Transport_g = models.IntegerField()
    Transport_f = models.IntegerField()
    Internat_g = models.IntegerField()
    Internat_f = models.IntegerField()
    Hebergement_g = models.IntegerField()
    Hebergement_f = models.IntegerField()
    Longitude = models.TextField()
    Latitude = models.TextField()
    # Geom              = models.GeometryField()

# Test


class Service_etab_edu(models.Model):
    Id_service_edu = models.CharField(max_length=10, primary_key=True)
    Service_education = models.CharField(max_length=50)


class Service_exist_edu(models.Model):
    Code_etab_edu = models.ForeignKey(Etab_education, on_delete=models.CASCADE)
    Id_service_edu = models.ForeignKey(
        Service_etab_edu, on_delete=models.CASCADE)

# voirie


class TypeVoirie(models.Model):
    Type_voirie = models.CharField(max_length=50)


class MilieuVoirie(models.Model):
    Milieu_voirie = models.CharField(max_length=20)


class EtatVoirie(models.Model):
    Etat_voirie = models.CharField(max_length=20)


class NiveauVoirie(models.Model):
    Niveau_voirie = models.CharField(max_length=20)


class Voirie(models.Model):
    Gid_voirie = models.IntegerField(primary_key=True)
    Code_secteur = models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    Code_commune = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Nom_voirie = models.CharField(max_length=30)
    Nom_voirie_ar = models.CharField(max_length=30)
    Type = models.ForeignKey(TypeVoirie, on_delete=models.CASCADE)
    Milieu = models.ForeignKey(MilieuVoirie, on_delete=models.CASCADE)
    Etat = models.ForeignKey(EtatVoirie, on_delete=models.CASCADE)
    Niveau = models.ForeignKey(NiveauVoirie, on_delete=models.CASCADE)
    # Geom            = models.GeometryField()


# voie ferree
class Voie_ferree(models.Model):
    Gid_voie_ferree = models.IntegerField(primary_key=True)
    Code_secteur = models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    Code_commune = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Nom_voie = models.CharField(max_length=50)
    Type_voie = models.CharField(max_length=20)
    # Geom                = models.GeometryField()

# Douar et sous douar


class Douar(models.Model):
    Code_commune = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Code_douar = models.CharField(max_length=20, primary_key=True)
    Code_douar_mere = models.ForeignKey(
        'self', on_delete=models.CASCADE, blank=True)
    Nom_douar_fr = models.CharField(max_length=100)
    Nom_douar_ar = models.CharField(max_length=100)
    Type = models.CharField(max_length=20)
    Milieu = models.CharField(max_length=20)
    Caractere = models.TextField()
    Population = models.IntegerField()
    Menage = models.IntegerField()
    Total_menages_sd = models.IntegerField()
    Type_douar = models.CharField(max_length=20)
    Est_Chef_lieu_commune = models.CharField(max_length=10)
    Est_Chef_lieu_cercle = models.CharField(max_length=10)
    Est_Chef_lieu_caidat = models.CharField(max_length=10)
    Longitude = models.TextField()
    Latitude = models.TextField()
    # Geom                  = models.GeometryField()

# Reseau_hydro


class Reseau_hydro(models.Model):
    Gid_reseau_hydro = models.IntegerField(primary_key=True)
    Code_secteur = models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    Code_commune = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Nom_reseau_hydro = models.CharField(max_length=50)
    Nom_reseau_hydro_ar = models.CharField(max_length=50)
    Type_reseau_hydro = models.CharField(max_length=50)
    classe = models.IntegerField()


# Etab sante

class TypeEtabSante(models.Model):
    Type_etab_sante = models.CharField(max_length=10)


class Etab_sante(models.Model):
    Code_secteur = models.ForeignKey(Secteurs, on_delete=models.CASCADE)
    Code_commune = models.ForeignKey(Bdt_commune, on_delete=models.CASCADE)
    Code_etab_sante = models.CharField(max_length=20, primary_key=True)
    Etab_fr = models.CharField("nom etablissement", max_length=100)
    Etab_ar = models.CharField("nom etablissement arabe", max_length=100)
    Circonscription_sanitaire = models.CharField(max_length=50)
    Type_etab = models.ForeignKey(TypeEtabSante, on_delete=models.CASCADE)
    Fonctionnel = models.CharField(max_length=5)
    Nbr_medecin = models.IntegerField()
    Nbr_infermier = models.IntegerField()
    Nbr_sage_femme = models.IntegerField()
    Longitude = models.TextField()
    Latitude = models.TextField()
    # Geom                  = models.GeometryField()


class Service_etab_sante(models.Model):
    Service_sante = models.CharField(max_length=50)


class Service_exist_sante(models.Model):
    Id_service_sante = models.ForeignKey(
        Service_etab_sante, on_delete=models.CASCADE)
    Code_etab_sante = models.ForeignKey(Etab_sante, on_delete=models.CASCADE)
