from django.shortcuts import render
from django.middleware.csrf import get_token
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.csrf import ensure_csrf_cookie

def home(request):
    return HttpResponse(f'This is Home page {get_token(request)}')


def csrf(request):
    return JsonResponse({'csrfToken': get_token(request)})

@ensure_csrf_cookie
@csrf_exempt
def O_K(request):
    rep = request.POST.get('user')
    # rep = 'Hamza'
    return HttpResponse(f'Hello {rep}')
