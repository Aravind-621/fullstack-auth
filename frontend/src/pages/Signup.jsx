import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";

import useAuth from "../hooks/useAuth";

import Input from "../components/common/Input";
import Button from "../components/common/Button";
import Alert from "../components/common/Alert";
import PasswordStrength from "../components/common/PasswordStrength";

import {
    getApiError,
    getFieldErrors
} from "../utils/errors";

function Signup() {
    const navigate = useNavigate();
    const { signup } = useAuth();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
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

        if (form.password !== form.confirmPassword) {
            setFields({
                confirmPassword: "Passwords do not match."
            });

            return;
        }

        try {
            setLoading(true);

            await signup({
                ...form,
                name: form.name.trim(),
                email: form.email.trim().toLowerCase()
            });

            navigate("/login", {
                replace: true,
                state: {
                    message: "Account created successfully. Please sign in.",
                    email: form.email.trim().toLowerCase()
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
        <>
            <div className="mb-6 inline-flex rounded-2xl bg-indigo-50 p-3 text-indigo-600">
                <UserPlus size={28} />
            </div>

            <h1 className="text-3xl font-bold">
                Create an account
            </h1>

            <p className="mt-2 text-sm text-slate-500">
                Get started with your personal workspace.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-7 space-y-4"
            >
                <Alert message={error} />

                <Input
                    label="Full name"
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    error={fields.name}
                    autoComplete="name"
                    minLength={3}
                    maxLength={100}
                    disabled={loading}
                    required
                />

                <Input
                    label="Email address"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    error={fields.email}
                    autoComplete="email"
                    maxLength={191}
                    disabled={loading}
                    required
                />

                <Input
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={handleChange}
                    error={fields.password}
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={72}
                    disabled={loading}
                    required
                />

                {form.password && (
                    <PasswordStrength password={form.password} />
                )}

                <Input
                    label="Confirm password"
                    name="confirmPassword"
                    type="password"
                    placeholder="Repeat your password"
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
                    Create account
                </Button>

            </form>

            <p className="mt-6 text-center text-sm text-slate-500">

                Already have an account?{" "}

                <Link
                    to="/login"
                    className="font-semibold text-indigo-600 hover:underline"
                >
                    Sign in
                </Link>

            </p>
        </>
    );
}

export default Signup;