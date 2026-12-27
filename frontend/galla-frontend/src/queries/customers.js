import { getCustomers, getCustomerTransactions } from "../services/auth";

export const customersQuery = {
    queryKey: ["customers"],
    queryFn: async () => (await getCustomers()).data,
    staleTime: 30000,
};

export const customerTransactionsQuery = (customerId) => ({
    queryKey: ["customer-transactions", String(customerId)],
    queryFn: async () => (await getCustomerTransactions(customerId)).data,
    staleTime: 30000,
    enabled: Boolean(customerId),
});
