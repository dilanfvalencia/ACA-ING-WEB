
from django.shortcuts import render
import requests

# Create your views here.
#Renderizar el template
def index(request):

    return render(request, 'vistas/index.html')