from decimal import Decimal

from django.db import models
from django.core.validators import MinValueValidator
from django.utils import timezone

from customers.models import Customer


class Transaction(models.Model):

    class TransactionType(models.TextChoices):
        CREDIT = "CREDIT", "Credit"
        PAYMENT = "PAYMENT", "Payment"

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
        choices=TransactionType.choices,
        max_length=10,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    due_date = models.DateField(null=True, blank=True)
    deleted_at = models.DateTimeField(blank=True, null=True)
    description = models.CharField(max_length=200, blank=True)

    class Meta:
        ordering = ["date", "created_at"]

        constraints = [
            models.CheckConstraint(
                condition=models.Q(amount__gt=0),
                name="transactions_amount_gt_zero",
            ),
        ]

    def __str__(self):
        return f"{self.customer.name} - {self.transaction_type} - {self.amount}"
