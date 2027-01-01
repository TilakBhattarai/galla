import api from "../api/axios";

// Register a new user
export const registerUser = (data) => {
    return api.post("/auth/register/", data); // Post request with the data of the user that registers.
}

export const loginUser = (data) => {
    return api.post("/auth/login/", data); // Post request with the data of the user that register.
}

export const refreshAccessToken = () => {
    return api.post("/auth/refresh/");
}

export const logoutUser = () => {
    return api.post("/auth/logout/");
}

export const getCustomers = () => {
    return api.get("/customers/");
}

export const createCustomer = (data) => {
    return api.post("/customers/", data);
}

export const updateCustomer = (customerId, data) => {
    return api.patch(`/customers/${customerId}/`, data);
}

export const getCustomerTransactions = (customerId) => {
    return api.get(`/customers/${customerId}/transactions/`);
}

export const addCredit = (customerId, data) => {
    return api.post(`/customers/${customerId}/transactions/`, data);
}

export const addPayment = (customerId, data) => {
    return api.post(`/customers/${customerId}/payments/`, data);
}

export const getMe = () => {
    return api.get("/auth/me/");
}

export const updateMe = (data) => {
    return api.patch("/auth/me/", data);
}