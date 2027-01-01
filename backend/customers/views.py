from rest_framework.permissions import IsAuthenticated
from .models import Customer
from .serializers import CustomerSerializer
from rest_framework.generics import ListCreateAPIView, RetrieveUpdateAPIView
from django.db.models import DecimalField, Sum, Q
from django.db.models.functions import Coalesce


class CustomerListCreateAPIView(ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = CustomerSerializer

    def get_queryset(self):
        money = DecimalField(max_digits=12, decimal_places=2)

        return (
            Customer.objects.filter(owner=self.request.user)
            .annotate(
                balance=Coalesce(
                    Sum(
                        "transactions__amount",
                        filter=Q(transactions__transaction_type="CREDIT"),
                    ),
                    0,
                    output_field=money,
                )
                - Coalesce(
                    Sum(
                        "transactions__amount",
                        filter=Q(transactions__transaction_type="PAYMENT"),
                    ),
                    0,
                    output_field=money,
                )
            )
            .order_by("-created_at")
        )

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class CustomerDetailAPIView(RetrieveUpdateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = CustomerSerializer

    def get_queryset(self):
        return Customer.objects.filter(owner=self.request.user)