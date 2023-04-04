from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework import viewsets
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView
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
    TestRgion,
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
    Etab_education_test,
    Region_V2,
    TestRgi,
)
from .serializers import CategorieEtabEduSerializers, EtabEduSerializers, SecteurSerializers, NatureEtabEduSerializers, SecteurEduSerializers, TypeEtabEduSerializers
from django_filters.rest_framework import DjangoFilterBackend


class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        # Add custom claims
        token['name'] = user.username
        token['fname'] = user.first_name
        token['lname'] = user.last_name
        token['email'] = user.email
        token['isStaff'] = user.is_staff
        token['isAdmin'] = user.is_superuser
        # ...

        return token


class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer


@api_view(['GET'])
def getRoute(request):
    routes = [
        '/api/token',
        '/api/token/refresh'
    ]
    return Response(routes)


@api_view(['GET'])
def getSecteurs(request):
    secteurs = Secteurs.objects.all()
    secteurSerializers = SecteurSerializers(secteurs, many=True)
    return Response(secteurSerializers.data)


@api_view(['GET'])
def getNature(request):
    nature = Nature_etab_edu.objects.all()
    natureSerializers = NatureEtabEduSerializers(nature, many=True)
    return Response(natureSerializers.data)


@api_view(['GET'])
def getSecEtub(request):
    secEtub = Secteur_etab_edu.objects.all()
    secEtubSerializers = SecteurEduSerializers(secEtub, many=True)
    return Response(secEtubSerializers.data)


@api_view(['GET'])
def getCategorie(request):
    categorie = Categorie_etab_edu.objects.all()
    categorieSerializers = CategorieEtabEduSerializers(categorie, many=True)
    return Response(categorieSerializers.data)


@api_view(['GET'])
def getType(request):
    type = Type_etab_edu.objects.all()
    typeSerializers = TypeEtabEduSerializers(type, many=True)
    return Response(typeSerializers.data)


@api_view(['GET'])
def getEdus(request):
    # filter_bachends = [DjangoFilterBackend]
    # filterset_fields = ('Etablissement_fr', 'Code_etab_edu')
    edu = Etab_education_test.objects.all()
    Etablissement_fr = request.query_params.get('Etablissement_fr')
    Fonctionne = request.query_params.get('Fonctionne')
    Nbr_Inscrit_G = request.query_params.get('Nbr_Inscrit_G')
    if Etablissement_fr is not None and Fonctionne is not None and Nbr_Inscrit_G is not None:
        edu = Etab_education_test.objects.filter(
            Etablissement_fr__istartswith=Etablissement_fr, Fonctionne__istartswith=Fonctionne,
            Nbr_inscrit_g__gte=Nbr_Inscrit_G)
    eduSerializers = EtabEduSerializers(edu, many=True)
    return Response(eduSerializers.data)


@api_view(['GET'])
def getEdu(request, code):
    edu = Etab_education_test.objects.get(Code_etab_edu=code)
    eduSerializers = EtabEduSerializers(edu, many=False)
    return Response(eduSerializers.data)


@api_view(['POST'])
def setEdus(request):
    serializer = EtabEduSerializers(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()

    return Response(serializer.data)


@api_view(['PUT'])
def updateEdu(request, code):
    edu = Etab_education_test.objects.get(Code_etab_edu=code)
    serializer = EtabEduSerializers(
        instance=edu, data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()

    return Response(serializer.data)


@api_view(['POST'])
def deleteEdus(request):
    ids_edu = request.data
    for id_etab in ids_edu:
        Etab_education_test.objects.get(Code_etab_edu=id_etab).delete()

    return Response('Deleted')
