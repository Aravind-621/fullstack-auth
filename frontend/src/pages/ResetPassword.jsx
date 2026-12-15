import { useEffect, useState } from "react";

import {
    Link,
    useNavigate,
    useSearchParams
} from "react-router-dom";

import { KeyRound } from "lucide-react";

import useAuth from "../hooks/useAuth";

import {
    resetPasswordApi,
    logoutApi
} from "../api/auth.api";

import Input from "../components/common/Input";
import Button from "../components/common/Button";
import Alert from "../components/common/Alert";
import PasswordStrength from "../components/common/PasswordStrength";

import {
    getApiError,
    getFieldErrors
} from "../utils/errors";

function ResetPassword() {
    const navigate = useNavigate();

    const [searchParams, setSearchParams] = useSearchParams();

    const {
        clearSession,
        refreshUser
    } = useAuth();

    const [token] = useState(
        () => searchParams.get("token") || ""
    );

    const [form, setForm] = useState({
        newPassword: "",
        confirmPassword: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [fields, setFields] = useState({});
    const [completed, setCompleted] = useState(false);

    useEffect(() => {
        if (searchParams.has("token")) {
            setSearchParams({}, { replace: true });
        }
    }, [searchParams, setSearchParams]);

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

        if (loading || !token || completed) return;

        setError("");
        setFields({});

        if (form.newPassword !== form.confirmPassword) {
            setFields({
                confirmPassword: "Passwords do not match."
            });

            return;
        }

        try {
            setLoading(true);

            await resetPasswordApi({
                token,
                newPassword: form.newPassword,
                confirmPassword: form.confirmPassword
            });

            setCompleted(true);
            setForm({
                newPassword: "",
                confirmPassword: ""
            });

            try {
                await logoutApi();

                clearSession();

                navigate("/login", {
                    replace: true,
                    state: {
                        message: "Password reset successfully. Please sign in."
                    }
                });

            } catch {
                await refreshUser();
            }

        } catch (error) {
            setError(getApiError(error));
            setFields(getFieldErrors(error));

        } finally {
            setLoading(false);
        }
    };

    if (completed) {
        return (
            <div className="space-y-5">

                <Alert
                    type="success"
                    message="Your password has been reset successfully."
                />

                <Link
                    to="/login"
                    className="block rounded-xl bg-indigo-600 px-5 py-3 text-center font-semibold text-white"
                >
                    Continue to sign in
                </Link>

            </div>
        );
    }

    if (!token) {
        return (
            <div className="space-y-5">

                <h1 className="text-2xl font-bold">
                    Invalid reset link
                </h1>

                <Alert message="The reset token is missing. Reopen your email link or request a new one." />

                <Link
                    to="/forgot-password"
                    className="block rounded-xl bg-indigo-600 px-5 py-3 text-center font-semibold text-white"
                >
                    Request new reset link
                </Link>

            </div>
        );
    }

    return (
        <>
            <div className="mb-6 inline-flex rounded-2xl bg-indigo-50 p-3 text-indigo-600">
                <KeyRound size={28} />
            </div>

            <h1 className="text-3xl font-bold">
                Reset password
            </h1>

            <p className="mt-2 text-sm text-slate-500">
                Create a new password for your account.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-7 space-y-5"
            >

                <Alert message={error} />

                <Input
                    label="New password"
                    name="newPassword"
                    type="password"
                    value={form.newPassword}
                    onChange={handleChange}
                    error={fields.newPassword}
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={72}
                    disabled={loading}
                    required
                />

                <PasswordStrength
                    password={form.newPassword}
                />

                <Input
                    label="Confirm new password"
                    name="confirmPassword"
                    type="password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    error={fields.confirmPassword}
                    autoComplete="new-password"
                    maxLength={72}
                    disabled={loading}
                    required
                />

                <Button
                    type="submit"
                    loading={loading}
                    className="w-full"
                >
                    Reset password
                </Button>

            </form>

            <Link
                to="/forgot-password"
                className="mt-6 block text-center text-sm font-semibold text-indigo-600"
            >
                Request another reset link
            </Link>
        </>
    );
}

export default ResetPassword;