import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";
import RoleRoute from "./RoleRoute";

import Home from "../pages/Home";
import Signup from "../pages/Signup";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import AdminDashboard from "../pages/AdminDashboard";
import Profile from "../pages/Profile";
import ChangePassword from "../pages/ChangePassword";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import Unauthorized from "../pages/Unauthorized";
import NotFound from "../pages/NotFound";

function AppRoutes() {
    return (
        <Routes>

            <Route element={<MainLayout />}>

                <Route index element={<Home />} />

                <Route
                    path="unauthorized"
                    element={<Unauthorized />}
                />

                <Route element={<AuthLayout />}>

                    <Route element={<GuestRoute />}>

                        <Route
                            path="signup"
                            element={<Signup />}
                        />

                        <Route
                            path="login"
                            element={<Login />}
                        />

                    </Route>

                    <Route
                        path="forgot-password"
                        element={<ForgotPassword />}
                    />

                    <Route
                        path="reset-password"
                        element={<ResetPassword />}
                    />

                </Route>

                <Route element={<ProtectedRoute />}>

                    <Route element={<DashboardLayout />}>

                        <Route
                            path="dashboard"
                            element={<Dashboard />}
                        />

                        <Route
                            path="profile"
                            element={<Profile />}
                        />

                        <Route
                            path="change-password"
                            element={<ChangePassword />}
                        />

                        <Route
                            element={
                                <RoleRoute
                                    allowedRoles={["ADMIN"]}
                                />
                            }
                        >

                            <Route
                                path="admin"
                                element={<AdminDashboard />}
                            />

                        </Route>

                    </Route>

                </Route>

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Route>

        </Routes>
    );
}

export default AppRoutes;