
from django.contrib import admin
from django.urls import path, include


urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('stageapp.urls')),
    path('api/', include('stageapp.api.urls')),
    path('api-auth/', include('rest_framework.urls')),
]
