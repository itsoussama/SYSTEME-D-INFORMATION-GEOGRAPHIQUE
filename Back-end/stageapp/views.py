from django.shortcuts import render
from django.middleware.csrf import get_token
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt


def home(request):
    return HttpResponse(f'This is Home page {get_token(request)}')


def csrf(request):
    return JsonResponse({'csrfToken': get_token(request)})


@csrf_exempt
def O_K(request):
    rep = request.POST['user']
    # rep = 'Hamza'
    return HttpResponse(f'Hello {rep}')
