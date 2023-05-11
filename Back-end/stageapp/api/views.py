from django.db.models import Count
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.authentication import BasicAuthentication
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView
from ..models import (
    Niveau_edu,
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
    # Categorie_etab_edu,
    Type_attachement,
    Type_enseignement,
    # Type_etab_edu,
    Etab_education,
    Voirie,
    Voie_ferree,
    TypeVoirie,
    EtatVoirie,
    NiveauVoirie,
    Douar,
    Reseau_hydro,
    TypeEtabSante,
    edu_changes
)
from .serializers import CommuneSerializers, EtabEduSerializers, NiveauEduSerializers, SecteurSerializers, SecteurEduSerializers, TypeAttachementSerializers, TypeEnseignementSerializers, deleteEtabEduSerializers
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.permissions import IsAuthenticated, IsAdminUser, AllowAny
from rest_framework.pagination import PageNumberPagination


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
@permission_classes([IsAuthenticated])
def getSecteurs(request):
    secteurs = Secteurs.objects.all()
    secteurSerializers = SecteurSerializers(secteurs, many=True)
    return Response(secteurSerializers.data)


@api_view(['GET'])
# @permission_classes([IsAuthenticated])
def getNature(request):
    nature = Niveau_edu.objects.all()
    natureSerializers = NiveauEduSerializers(nature, many=True)
    return Response(natureSerializers.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getSecEtub(request):
    secEtub = Secteur_etab_edu.objects.all()
    secEtubSerializers = SecteurEduSerializers(secEtub, many=True)
    return Response(secEtubSerializers.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getCategorie(request):
    categorie = Type_attachement.objects.all()
    categorieSerializers = TypeAttachementSerializers(categorie, many=True)
    return Response(categorieSerializers.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getType(request):
    type = Type_enseignement.objects.all()
    typeSerializers = TypeEnseignementSerializers(type, many=True)
    return Response(typeSerializers.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getCommune(request):
    type = Bdt_commune.objects.all()
    typeSerializers = CommuneSerializers(type, many=True)
    return Response(typeSerializers.data)


@api_view(['GET'])
@permission_classes([IsAdminUser, IsAuthenticated])
def getEdus(request):
    search_query = {
        'Etablissement_fr': request.query_params.get('Etablissement_fr'),
        'Etablissement_ar': request.query_params.get('Etablissement_ar'),
        'Code_gresa': request.query_params.get('Code_gresa'),
        'Fonctionne': request.query_params.get('Fonctionne'),
        'Nbr_Inscrit_G': request.query_params.get('Nbr_Inscrit_G'),
        'Nbr_Inscrit_F': request.query_params.get('Nbr_Inscrit_F'),
        'Code_commune': request.query_params.get('Code_commune'),
        'Code_secteur': request.query_params.get('Code_secteur'),
    }
    # filter_bachends = [DjangoFilterBackend]
    # filterset_fields = ('Etablissement_fr', 'Code_etab_edu')
    pg = PageNumberPagination()
    pg.page_size = 5
    edu = Etab_education.objects.all().order_by('-Code_etab_edu')
    # edu = Etab_education.objects.raw(
    #     'SELECT * FROM stageapp_etab_education where id = 5')
    result_page = pg.paginate_queryset(edu, request)

    if None not in search_query.values():

        # if search_query['Etablissement_fr'] is not None and search_query['Fonctionne'] is not None and search_query['Nbr_Inscrit_G'] is not None:
        if search_query['Code_commune'] == '':
            edu = Etab_education.objects.filter(
                Etablissement_fr__istartswith=search_query[
                    'Etablissement_fr'],
                Fonctionne__istartswith=search_query['Fonctionne'],
                Nbr_inscrit_g__gte=search_query['Nbr_Inscrit_G'] or str(0),
                Nbr_inscrit_f__gte=search_query['Nbr_Inscrit_F'] or str(0),
                Code_gresa__istartswith=search_query['Code_gresa'],
                # Code_commune=search_query['Code_commune'] if search_query['Code_commune'] != '' else 1,
            ).order_by('id')
        else:
            edu = Etab_education.objects.filter(
                Etablissement_fr__istartswith=search_query[
                    'Etablissement_fr'],
                Fonctionne__istartswith=search_query['Fonctionne'],
                Nbr_inscrit_g__gte=search_query['Nbr_Inscrit_G'] or str(0),
                Nbr_inscrit_f__gte=search_query['Nbr_Inscrit_F'] or str(0),
                Code_gresa__istartswith=search_query['Code_gresa'],
                Code_commune=search_query['Code_commune'],
            ).order_by('id')
        # edu = Etab_education.objects.raw(
        #     'SELECT * FROM stageapp_etab_education where id = 5')
        result_page = pg.paginate_queryset(edu, request)
    eduSerializers = EtabEduSerializers(result_page, many=True)
    return pg.get_paginated_response(eduSerializers.data)
    # return Response(eduSerializers.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getEdu(request, code):
    edu = Etab_education.objects.get(Code_etab_edu=code)
    eduSerializers = EtabEduSerializers(edu, many=False)
    return Response(eduSerializers.data)


@api_view(['POST'])
@permission_classes([IsAdminUser, IsAuthenticated])
def setEdus(request):
    serializer = EtabEduSerializers(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()

    return Response(serializer.data)


@api_view(['PUT'])
@permission_classes([IsAdminUser, IsAuthenticated])
def updateEdu(request, code):
    edu = Etab_education.objects.get(Code_etab_edu=code)
    serializer = EtabEduSerializers(
        instance=edu, data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()

    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAdminUser, IsAuthenticated])
def deleteEdus(request):
    ids_edu = request.data
    for id_etab in ids_edu:
        Etab_education.objects.get(Code_etab_edu=id_etab).delete()

    return Response('Deleted')

# soft delete


@api_view(['GET'])
@permission_classes([IsAdminUser, IsAuthenticated])
def getEduChange(request):
    pg = PageNumberPagination()
    pg.page_size = 5
    # edu = Etab_education.objects.raw(
    eduChanges = edu_changes.objects.all()
    #     'SELECT * FROM stageapp_etab_education where id = 5')
    result_page = pg.paginate_queryset(eduChanges, request)

    DeletedEduSerializers = deleteEtabEduSerializers(result_page, many=True)
    return pg.get_paginated_response(DeletedEduSerializers.data)
    # return Response(DeletedEduSerializers.data)

# count etablissement edu


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def countEdus(request):
    count_edu = Etab_education.objects.count()
    return Response(count_edu)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def countEdusSecteurs(request):
    count_edu_secteurs = Secteur_etab_edu.objects.annotate(
        eduSecteurCount=Count('etab_education')).values()
    return Response(count_edu_secteurs)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def countEdusCategorie(request):
    count_edu_categorie = Type_attachement.objects.annotate(
        eduCategorieCount=Count('etab_education')).values()
    return Response(count_edu_categorie)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def countEdusNature(request):
    count_edu_nature = Niveau_edu.objects.annotate(
        eduNatureCount=Count('etab_education')).values()
    return Response(count_edu_nature)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def countEdusTyoe(request):
    count_edu_type = Type_enseignement.objects.annotate(
        eduTypeCount=Count('etab_education')).values()
    return Response(count_edu_type)
    return Response(0)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def countEdusFonctionnel(request):
    count_edu_fonctionnel = Etab_education.objects.filter(
        Fonctionne='non').count()
    return Response(count_edu_fonctionnel)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def countEdusSansTransport(request):
    count_edu_sans_trans = Etab_education.objects.filter(
        Transport_f=0, Transport_g=0).count()
    return Response(count_edu_sans_trans)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def countEdusSansHebergment(request):
    count_edu_sans_heber = Etab_education.objects.filter(
        Hebergement_f=0, Hebergement_g=0).count()
    return Response(count_edu_sans_heber)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def countEdusSansInternat(request):
    count_edu_sans_inter = Etab_education.objects.filter(
        Internat_f=0, Internat_g=0).count()
    return Response(count_edu_sans_inter)
