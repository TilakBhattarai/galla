from django.db import models
from django.conf import settings


class Shop(models.Model):
    owner = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="shop",
    )

    name = models.CharField(max_length=150)

    def __str__(self):
        return self.name
