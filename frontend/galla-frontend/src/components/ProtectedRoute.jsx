import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
    const { accessToken, loading } = useAuth();

    if (loading) return <Outlet />;

    if (!accessToken) return <Navigate to="/login" replace />

    return <Outlet />
};

export default ProtectedRoute;