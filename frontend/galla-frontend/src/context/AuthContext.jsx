import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react"
import { loginUser, logoutUser } from "../services/auth"
import { setAPIToken, releaseRequests } from "../api/axios";
import { useQueryClient } from "@tanstack/react-query";
import { customersQuery } from "../queries/customers";

const AuthContext = createContext(null);
const SESSION_KEY = "hasSession";

export const AuthProvider = ({ children }) => {

    const queryClient = useQueryClient();

    const [accessToken, setAccessToken] = useState(null);
    const [logoutMessage, setLogoutMessage] = useState("");
    const [loginMessage, setLoginMessage] = useState("");
    const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(SESSION_KEY)));
    const called = useRef(false);

    const login = async (data) => {
        setLogoutMessage("");

        const response = await loginUser(data);

        localStorage.setItem(SESSION_KEY, "true");
        setAPIToken(response.data.access);

        queryClient.clear();

        // Fetch customers and store them in the cache
        await queryClient.query(customersQuery).catch(() => { });

        setLoginMessage("Welcome back.");
        setAccessToken(response.data.access);

        return response;
    };
    const logout = async () => {
        try {
            await logoutUser();
            setLoginMessage("");
            setLogoutMessage("You've been logged out.");
        } finally {
            localStorage.removeItem(SESSION_KEY);
            setAccessToken(null);
            setAPIToken(null);
            queryClient.clear();
        }
    }

    const clearLogoutMessage = useCallback(() => setLogoutMessage(""), []);
    const clearLoginMessage = useCallback(() => setLoginMessage(""), []);

    async function checkLogin() {
        try {
            if (!localStorage.getItem(SESSION_KEY)) return;

            const res = await fetch("/api/auth/refresh/", {
                method: "POST",
                credentials: "include",
                signal: AbortSignal.timeout(15000)
            });

            if (res.ok) {
                const data = await res.json();
                setAccessToken(data.access);
                setAPIToken(data.access);
            } else if ([400, 401, 403].includes(res.status)) {
                localStorage.removeItem(SESSION_KEY);
                queryClient.clear();
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
            releaseRequests();
        }
    }

    useEffect(() => {
        if (called.current) return;
        called.current = true;
        checkLogin();
    }, [])

    return <AuthContext.Provider value={{ accessToken, login, logout, loading, checkLogin, isAuthenticated: Boolean(accessToken), clearLogoutMessage, logoutMessage, clearLoginMessage, loginMessage }}>
        {children}
    </AuthContext.Provider>
}

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}