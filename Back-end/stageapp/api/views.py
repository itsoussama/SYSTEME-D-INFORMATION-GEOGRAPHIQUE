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
from .serializers import EtabEduSerializers, SecteurSerializers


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
def getEdus(request):
    edu = Etab_education_test.objects.all()
    eduSerializers = EtabEduSerializers(edu, many=True)
    return Response(eduSerializers.data)


@api_view(['POST'])
def setEdus(request):
    serializer = EtabEduSerializers(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()

    return Response(serializer.data)
