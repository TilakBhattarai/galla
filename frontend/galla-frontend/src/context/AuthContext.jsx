import { createContext, useContext, useState } from "react"
import { loginUser } from "../services/auth"

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [accessToken, setAccessToken] = useState(null);

    const login = async (data) => {
        const response = await loginUser(data);

        setAccessToken(response.data.access);
        return response;
    }

    const logout = async () => {
        setAccessToken(null);
    }

    return <AuthContext.Provider value={{ accessToken, login, logout, isAuthenticated: Boolean(accessToken) }}>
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