export const handleAPIError = (error) => {
    const data = error.response?.data;

    if (data && typeof data === "object") {
        if (data.detail) {
            return { general: data.detail };
        }

        return data;
    }

    if (error.response) {
        return { general: "Something went wrong. Please try again." };
    }

    return { general: "Cannot reach the server. Check your connection." };
};