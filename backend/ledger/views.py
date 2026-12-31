from decimal import Decimal

from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from customers.models import Customer
from .models import Transaction
from .serializers import TransactionSerializer


class CustomerTransactionListAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, customer_id):
        customer = get_object_or_404(
            Customer,
            id=customer_id,
            owner=request.user,
        )

        transactions = list(
            Transaction.objects.filter(
                customer=customer,
                deleted_at__isnull=True,
            ).order_by("date", "created_at", "id")
        )

        running_balance = Decimal("0.00")
        latest_credit_due_date = None

        for tx in transactions:
            if tx.transaction_type == Transaction.TransactionType.CREDIT:
                running_balance += tx.amount
                if tx.due_date is not None:
                    latest_credit_due_date = tx.due_date
            else:
                running_balance -= tx.amount

            tx.running_balance = running_balance

        transactions.reverse()

        due_date = latest_credit_due_date if running_balance > 0 else None

        return Response(
            {
                "customer": {
                    "id": customer.id,
                    "name": customer.name,
                    "phone": customer.phone,
                },
                "balance": f"{running_balance:.2f}",
                "due_date": due_date,
                "transactions": TransactionSerializer(transactions, many=True).data,
            }
        )

    def post(self, request, customer_id):
        customer = get_object_or_404(
            Customer,
            id=customer_id,
            owner=request.user,
        )

        serializer = TransactionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        tx = serializer.save(
            customer=customer,
            transaction_type=Transaction.TransactionType.CREDIT,
        )

        return Response(
            TransactionSerializer(tx).data,
            status=status.HTTP_201_CREATED,
        )
