import axios from "axios"; // Import axios to make HTTP requests (GET, POST, DELETE, etc.)

const api = axios.create({ // Create a reusable axios instance
    baseURL: import.meta.env.VITE_API_BASE_URL, // Get the base API URL from the .env file

    withCredentials: true, // Allow cookies to be sent and received with requests

    timeout: 15000, // If the server doesn't respond within 15 seconds, the request times out

    headers: {
        Accept: "application/json" // Tell Django that we expect a JSON response
    }
});

export default api; // Export the configured API so other files can use it