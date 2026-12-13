from django.db import models
from django.conf import settings


class Customer(models.Model):
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="customers",
    )
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["name", "created_at"]

        constraints = [
            models.UniqueConstraint(
                fields=["owner", "phone"],
                condition=~models.Q(phone=""),
                name="unique_phone_per_owner",
            )
        ]

    def __str__(self):
        return self.name
