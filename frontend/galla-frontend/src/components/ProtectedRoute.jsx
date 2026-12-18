import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";

const ProtectedRoute = () => {
    const { accessToken, loading } = useAuth();

    if (loading) {
        return (
            <Loading
                fullScreen
                size="xl"
                message="Checking your session..."
            />
        );
    }

    if (!accessToken) return <Navigate to="/login" replace />

    return <Outlet />
};

export default ProtectedRoute;