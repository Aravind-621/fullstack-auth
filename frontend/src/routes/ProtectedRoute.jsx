import {
    Navigate,
    Outlet,
    useLocation
} from "react-router-dom";

import useAuth from "../hooks/useAuth";
import Loader from "../components/common/Loader";
import Alert from "../components/common/Alert";
import Button from "../components/common/Button";

function ProtectedRoute() {
    const {
        isAuthenticated,
        loading,
        sessionError,
        refreshUser
    } = useAuth();

    const location = useLocation();

    if (loading) {
        return <Loader message="Checking your session..." />;
    }

    if (sessionError) {
        return (
            <div className="mx-auto max-w-md space-y-4 p-8">

                <Alert message={sessionError} />

                <Button onClick={refreshUser}>
                    Retry connection
                </Button>

            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location.pathname }}
            />
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;