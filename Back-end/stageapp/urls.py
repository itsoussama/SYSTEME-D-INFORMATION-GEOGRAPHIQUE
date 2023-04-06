from django.urls import path
from . import views



urlpatterns = [
    path('', views.home, name='home'),
    path('csrf/', views.csrf, name='csrf'),
    path('rep/', views.O_K, name='ok'),
]
