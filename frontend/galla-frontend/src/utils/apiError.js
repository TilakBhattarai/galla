export const handleAPIError = (error) => {
    if (error.response?.status === 400 && typeof error.response.data === "object") {
        return error.response.data;
    }

    if (error.response) {
        return { general: "Something went wrong. Please try again." };
    }

    return { general: "Cannot reach the server. Check your connection." };
};