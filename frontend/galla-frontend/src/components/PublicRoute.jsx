import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loading from "./Loading";

const PublicRoute = () => {
    const { loading, accessToken } = useAuth();

    if (loading) {
        return (
            <Loading
                fullScreen
                size="xl"
                message="Checking your session..."
            />
        );
    }

    if (accessToken) return <Navigate to="/dashboard" replace />

    return <Outlet />
};

export default PublicRoute;