import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    LockKeyhole,
    ShieldCheck
} from "lucide-react";

import useAuth from "../hooks/useAuth";
import { changePasswordApi } from "../api/auth.api";

import Input from "../components/common/Input";
import Button from "../components/common/Button";
import Alert from "../components/common/Alert";
import PasswordStrength from "../components/common/PasswordStrength";

import {
    getApiError,
    getFieldErrors
} from "../utils/errors";

function ChangePassword() {
    const navigate = useNavigate();
    const { clearSession } = useAuth();

    const [form, setForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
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

        setError("");
        setFields({});

        if (form.newPassword !== form.confirmPassword) {
            setFields({
                confirmPassword: "Passwords do not match."
            });

            return;
        }

        if (form.currentPassword === form.newPassword) {
            setFields({
                newPassword: "Choose a different password."
            });

            return;
        }

        try {
            setLoading(true);

            await changePasswordApi(form);

            clearSession();

            navigate("/login", {
                replace: true,
                state: {
                    message: "Password changed successfully. Sign in with your new password."
                }
            });

        } catch (error) {
            setError(getApiError(error));
            setFields(getFieldErrors(error));

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">

            <div>
                <h1 className="text-3xl font-bold">
                    Account Security
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    Manage your password and account protection.
                </p>
            </div>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">

                <div className="mb-6 flex items-center gap-4">

                    <div className="rounded-xl bg-indigo-50 p-4 text-indigo-600">
                        <LockKeyhole size={27} />
                    </div>

                    <div>
                        <h2 className="text-xl font-bold">
                            Change password
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Choose a strong and unique password.
                        </p>
                    </div>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="max-w-xl space-y-5"
                >

                    <Alert message={error} />

                    <Alert
                        type="info"
                        message="Changing your password will invalidate existing login sessions."
                    />

                    <Input
                        label="Current password"
                        name="currentPassword"
                        type="password"
                        value={form.currentPassword}
                        onChange={handleChange}
                        error={fields.currentPassword}
                        autoComplete="current-password"
                        disabled={loading}
                        required
                    />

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
                    >
                        <ShieldCheck size={18} />
                        Update password
                    </Button>

                </form>

            </section>

        </div>
    );
}

export default ChangePassword;