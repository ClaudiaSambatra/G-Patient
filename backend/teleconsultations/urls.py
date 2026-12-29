from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import TeleconsultationPubliqueView, TeleconsultationViewSet

router = DefaultRouter()
router.register(r'', TeleconsultationViewSet, basename='teleconsultation')

urlpatterns = [
    path('public/', TeleconsultationPubliqueView.as_view(), name='teleconsultation-publique'),
    path('', include(router.urls)),
]
