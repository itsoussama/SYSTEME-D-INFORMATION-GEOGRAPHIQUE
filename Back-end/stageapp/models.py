from django.db import models


class User(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    username = models.CharField(max_length=150, unique=True, null=False)
    email = models.EmailField()
    password = models.CharField(max_length=250)

    def __str__(self):
        return self.first_name + ' ' + self.last_name
