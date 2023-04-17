from django.urls import path, include
from . import views
from . import views
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('', views.getRoute),
    path('token/', views.MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('secteurs/', views.getSecteurs, name='secteurs'),
    path('nature/', views.getNature, name='nature'),
    path('secetub/', views.getSecEtub, name='secetub'),
    path('categorie/', views.getCategorie, name='categorie'),
    path('commune/', views.getCommune, name='commune'),
    path('type/', views.getType, name='type'),
    path('edu/', views.getEdus, name='edu'),
    path('edu/<str:code>/update/', views.updateEdu, name='update_edu'),
    path('edu/create/', views.setEdus, name='create_edu'),
    path('edu/deleteedus/', views.deleteEdus, name='delete_edu'),
    path('edu/<str:code>/', views.getEdu, name='get_edu'),
    path('deleted/edu/', views.getEduChange, name='get_edu_changes'),
]
