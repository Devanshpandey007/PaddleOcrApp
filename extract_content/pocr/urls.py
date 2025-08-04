from django.urls import path
from . import views

urlpatterns = [
    path('api/ocr/', views.OCRApiView.as_view(), name="ocr"),
]