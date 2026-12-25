import { getCustomers } from "../services/auth";

export const customersQuery = { // we are creating one object that says how to fetch and manage the data
    queryKey: ["customers"], // Unique cache key used by React Query to identify customers data
    queryFn: async () => (await getCustomers()).data, // Fetcher function that retrieves customers data from the API
    staleTime: 30000, // Keeps cached data fresh for 30s before it becomes stale (refetches only on triggers, not automatically)
};