import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react"
import { loginUser, logoutUser } from "../services/auth"
import { setAPIToken } from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [accessToken, setAccessToken] = useState(null);
    const [logoutMessage, setLogoutMessage] = useState("");
    const [loginMessage, setLoginMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const called = useRef(false);

    const login = async (data) => {
        setLogoutMessage("");
        const response = await loginUser(data);
        setLoginMessage("Welcome back! You have logged in successfully.");

        setAPIToken(response.data.access);
        setAccessToken(response.data.access);
        return response;
    }

    const logout = async () => {

        try {
            await logoutUser();
            setLoginMessage("");
            setLogoutMessage("Logged out successfully!");

        } finally {
            setAccessToken(null);
            setAPIToken(null);
        }
    }

    const clearLogoutMessage = useCallback(() => setLogoutMessage(""), []);
    const clearLoginMessage = useCallback(() => setLoginMessage(""), []);

    async function checkLogin() {
        try {
            const res = await fetch("/api/auth/refresh/", {
                method: "POST",
                credentials: "include"
            })

            if (res.ok) {
                const data = await res.json();

                setAccessToken(data.access);
                setAPIToken(data.access);
            }
        }
        catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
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