import { getMe } from "../services/auth";

export const meQuery = {
    queryKey: ['me'],
    queryFn: async () => (await getMe()).data,
    staleTime: 30000
}