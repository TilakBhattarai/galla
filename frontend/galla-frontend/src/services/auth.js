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
    return api.get("/customers/"); // /api adds here automatically
}