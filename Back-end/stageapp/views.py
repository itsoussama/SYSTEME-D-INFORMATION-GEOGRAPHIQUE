from django.shortcuts import render
from django.middleware.csrf import get_token
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.csrf import ensure_csrf_cookie


def home(request):
    request.COOKIES['csrftoken'] = get_token(request)
    x = request.COOKIES['csrftoken']
    response = HttpResponse(f'This is Home page  {x}')
    response.set_cookie(
        'csrftoken', get_token(request))
    return response


def csrf(request):
    return JsonResponse({'csrfToken': get_token(request)})

@ensure_csrf_cookie
@csrf_exempt
def O_K(request):
    rep = request.POST['user']
    # rep = 'Hamza'
    return HttpResponse(f'Hello {rep}')
