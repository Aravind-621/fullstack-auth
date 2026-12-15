import { useState } from "react";

import {
    Link,
    useNavigate,
    useLocation
} from "react-router-dom";

import { LogIn } from "lucide-react";

import useAuth from "../hooks/useAuth";

import Input from "../components/common/Input";
import Button from "../components/common/Button";
import Alert from "../components/common/Alert";

import {
    getApiError,
    getFieldErrors
} from "../utils/errors";

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const {
        login,
        sessionMessage,
        clearSessionMessage
    } = useAuth();

    const [form, setForm] = useState({
        email: location.state?.email || "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [fields, setFields] = useState({});

    const handleChange = event => {
        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));

        setFields(previous => ({
            ...previous,
            [name]: ""
        }));

        setError("");
    };

    const handleSubmit = async event => {
        event.preventDefault();

        if (loading) return;

        try {
            setLoading(true);
            setError("");
            setFields({});

            clearSessionMessage();

            const user = await login({
                email: form.email.trim().toLowerCase(),
                password: form.password
            });

            const allowedPaths = [
                "/dashboard",
                "/profile",
                "/change-password",
                ...(user.role === "ADMIN" ? ["/admin"] : [])
            ];

            const from = location.state?.from;

            const destination = allowedPaths.includes(from)
                ? from
                : user.role === "ADMIN"
                    ? "/admin"
                    : "/dashboard";

            navigate(destination, { replace: true });

        } catch (error) {
            setError(getApiError(error));
            setFields(getFieldErrors(error));

        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="mb-6 inline-flex rounded-2xl bg-indigo-50 p-3 text-indigo-600">
                <LogIn size={28} />
            </div>

            <h1 className="text-3xl font-bold">
                Welcome back
            </h1>

            <p className="mt-2 text-sm text-slate-500">
                Enter your credentials to access your account.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
            >

                <Alert
                    type="success"
                    message={location.state?.message}
                />

                <Alert
                    type="info"
                    message={sessionMessage}
                />

                <Alert message={error} />

                <Input
                    label="Email address"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    error={fields.email}
                    autoComplete="email"
                    disabled={loading}
                    required
                />

                <Input
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    error={fields.password}
                    autoComplete="current-password"
                    disabled={loading}
                    required
                />

                <div className="text-right">

                    <Link
                        to="/forgot-password"
                        className="text-sm font-semibold text-indigo-600 hover:underline"
                    >
                        Forgot password?
                    </Link>

                </div>

                <Button
                    type="submit"
                    loading={loading}
                    className="w-full"
                >
                    Sign in
                </Button>

            </form>

            <p className="mt-7 text-center text-sm text-slate-500">

                Don't have an account?{" "}

                <Link
                    to="/signup"
                    className="font-semibold text-indigo-600 hover:underline"
                >
                    Create account
                </Link>

            </p>
        </>
    );
}

export default Login;