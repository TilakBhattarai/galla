import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PublicRoute = () => {
    const { loading, accessToken } = useAuth();

    if (loading || accessToken) return <Navigate to="/customers" replace />;

    if (accessToken) return <Navigate to="/customers" replace />

    return <Outlet />
};

export default PublicRoute;