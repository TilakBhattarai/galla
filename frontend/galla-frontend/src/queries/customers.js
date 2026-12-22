import { getCustomers } from "../services/auth";

export const customersQuery = {
    queryKey: ["customers"],
    queryFn: async () => (await getCustomers()).data,
    staleTime: 30000,
};