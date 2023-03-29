from django.urls import path, include
from . import views
from . import views
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('', views.getRoute),
    path('token/', views.MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('secteurs/', views.getSecteurs, name='secteurs'),
    path('edu/', views.getEdus, name='edu'),
    path('edu/create/', views.setEdus, name='create_edu'),
]
