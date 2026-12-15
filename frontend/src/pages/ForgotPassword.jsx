import { useState } from "react";
import { Link } from "react-router-dom";

import {
    Mail,
    MailCheck,
    ArrowLeft
} from "lucide-react";

import { forgotPasswordApi } from "../api/auth.api";

import Input from "../components/common/Input";
import Button from "../components/common/Button";
import Alert from "../components/common/Alert";

import {
    getApiError,
    getFieldErrors
} from "../utils/errors";

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState("");
    const [fields, setFields] = useState({});

    const handleSubmit = async event => {
        event.preventDefault();

        if (loading) return;

        try {
            setLoading(true);
            setError("");
            setFields({});

            await forgotPasswordApi({
                email: email.trim().toLowerCase()
            });

            setSent(true);

        } catch (error) {
            setError(getApiError(error));
            setFields(getFieldErrors(error));

        } finally {
            setLoading(false);
        }
    };

    if (sent) {
        return (
            <div className="space-y-5 text-center">

                <div className="mx-auto grid size-20 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <MailCheck size={38} />
                </div>

                <h1 className="text-3xl font-bold">
                    Check your email
                </h1>

                <p className="text-sm leading-relaxed text-slate-500">
                    If an account exists for the email address
                    you entered, a password reset link will
                    be sent to your inbox.
                </p>

                <p className="break-all font-semibold">
                    {email}
                </p>

                <p className="text-xs text-slate-500">
                    Check your spam folder if you cannot find the email.
                </p>

                <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setSent(false)}
                >
                    Use another email
                </Button>

                <Link
                    to="/login"
                    className="block text-sm font-semibold text-indigo-600"
                >
                    Return to sign in
                </Link>

            </div>
        );
    }

    return (
        <>
            <div className="mb-6 inline-flex rounded-2xl bg-indigo-50 p-3 text-indigo-600">
                <Mail size={28} />
            </div>

            <h1 className="text-3xl font-bold">
                Forgot password?
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-500">
                Enter your registered email address and
                we'll send password recovery instructions
                if the account exists.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-7 space-y-5"
            >

                <Alert message={error} />

                <Input
                    label="Email address"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={event => {
                        setEmail(event.target.value);
                        setError("");
                        setFields({});
                    }}
                    error={fields.email}
                    autoComplete="email"
                    disabled={loading}
                    required
                />

                <Button
                    type="submit"
                    loading={loading}
                    className="w-full"
                >
                    Send reset link
                </Button>

            </form>

            <Link
                to="/login"
                className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-indigo-600"
            >
                <ArrowLeft size={17} />
                Back to sign in
            </Link>
        </>
    );
}

export default ForgotPassword;