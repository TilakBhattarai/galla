from decimal import Decimal

from django.db import models
from django.core.validators import MinValueValidator
from django.utils import timezone

from customers.models import Customer


class Transaction(models.Model):
    TRANSACTION_CHOICES = [
        ("CREDIT", "Credit"),
        ("PAYMENT", "Payment"),
    ]

    customer = models.ForeignKey(
        Customer,
        on_delete=models.PROTECT,
        related_name="transactions",
    )

    date = models.DateField(default=timezone.localdate)

    amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal("0.01"))],
    )

    transaction_type = models.CharField(
        choices=TRANSACTION_CHOICES,
        max_length=10,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    due_date = models.DateField(null=True, blank=True)
    description = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return f"{self.customer.name} - {self.transaction_type} - {self.amount}"
