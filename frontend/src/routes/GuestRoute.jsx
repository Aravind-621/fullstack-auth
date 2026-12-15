import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import Loader from "../components/common/Loader";
import Alert from "../components/common/Alert";
import Button from "../components/common/Button";

function GuestRoute() {
    const {
        isAuthenticated,
        isAdmin,
        loading,
        sessionError,
        refreshUser
    } = useAuth();

    if (loading) {
        return <Loader />;
    }

    if (sessionError) {
        return (
            <div className="space-y-4">

                <Alert message={sessionError} />

                <Button onClick={refreshUser}>
                    Retry connection
                </Button>

            </div>
        );
    }

    if (isAuthenticated) {
        return (
            <Navigate
                to={isAdmin ? "/admin" : "/dashboard"}
                replace
            />
        );
    }

    return <Outlet />;
}

export default GuestRoute;