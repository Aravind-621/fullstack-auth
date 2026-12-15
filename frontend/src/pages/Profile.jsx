import { useEffect, useState } from "react";

import {
    UserRound,
    Save,
    Mail,
    ShieldCheck
} from "lucide-react";

import useAuth from "../hooks/useAuth";

import {
    getProfileApi,
    updateProfileApi
} from "../api/user.api";

import Input from "../components/common/Input";
import Button from "../components/common/Button";
import Alert from "../components/common/Alert";
import Loader from "../components/common/Loader";

import {
    getApiError,
    getFieldErrors
} from "../utils/errors";

function Profile() {
    const { updateUser } = useAuth();

    const [profile, setProfile] = useState(null);

    const [form, setForm] = useState({
        name: "",
        email: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [fields, setFields] = useState({});
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        const fetchProfile = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getProfileApi(
                    controller.signal
                );

                if (controller.signal.aborted) return;

                setProfile(response.data);

                setForm({
                    name: response.data.name,
                    email: response.data.email
                });

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(getApiError(error));
                }

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchProfile();

        return () => controller.abort();

    }, [retry]);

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
        setSuccess("");
    };

    const handleSubmit = async event => {
        event.preventDefault();

        if (saving) return;

        setError("");
        setSuccess("");
        setFields({});

        const data = {};

        const name = form.name.trim();
        const email = form.email.trim().toLowerCase();

        if (name !== profile.name) {
            data.name = name;
        }

        if (email !== profile.email) {
            data.email = email;
        }

        if (Object.keys(data).length === 0) {
            setSuccess("No changes to save.");
            return;
        }

        try {
            setSaving(true);

            const response = await updateProfileApi(data);

            setProfile(response.data);
            updateUser(response.data);

            setForm({
                name: response.data.name,
                email: response.data.email
            });

            setSuccess(response.message);

        } catch (error) {
            setError(getApiError(error));
            setFields(getFieldErrors(error));

        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <Loader message="Loading your profile..." />;
    }

    if (!profile) {
        return (
            <div className="space-y-4">

                <Alert message={error} />

                <Button onClick={() => setRetry(value => value + 1)}>
                    Try again
                </Button>

            </div>
        );
    }

    return (
        <div className="space-y-6">

            <div>
                <h1 className="text-3xl font-bold">
                    My Profile
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    View and update your personal information.
                </p>
            </div>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">

                <div className="flex flex-wrap items-center gap-5 border-b border-slate-100 pb-7">

                    <div className="grid size-20 place-items-center rounded-3xl bg-indigo-100 text-3xl font-bold text-indigo-700">
                        {profile.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">

                        <h2 className="break-all text-xl font-bold">
                            {profile.name}
                        </h2>

                        <p className="mt-1 flex items-center gap-2 break-all text-sm text-slate-500">
                            <Mail size={15} />
                            {profile.email}
                        </p>

                        <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                            <ShieldCheck size={14} />
                            {profile.role}
                        </span>

                    </div>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mt-7 space-y-5"
                >

                    <h2 className="flex items-center gap-2 text-lg font-bold">
                        <UserRound size={20} />
                        Personal information
                    </h2>

                    <Alert message={error} />

                    <Alert
                        type="success"
                        message={success}
                    />

                    <Input
                        label="Full name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        error={fields.name}
                        autoComplete="name"
                        minLength={2}
                        maxLength={100}
                        disabled={saving}
                        required
                    />

                    <Input
                        label="Email address"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        error={fields.email}
                        autoComplete="email"
                        maxLength={191}
                        disabled={saving}
                        required
                    />

                    <Input
                        label="Account role"
                        value={profile.role}
                        disabled
                        readOnly
                    />

                    <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-5">

                        <Button
                            type="submit"
                            loading={saving}
                        >
                            <Save size={17} />
                            Save changes
                        </Button>

                        <Button
                            variant="outline"
                            disabled={saving}
                            onClick={() => {
                                setForm({
                                    name: profile.name,
                                    email: profile.email
                                });

                                setFields({});
                                setError("");
                                setSuccess("");
                            }}
                        >
                            Cancel
                        </Button>

                    </div>

                </form>

            </section>

        </div>
    );
}

export default Profile;