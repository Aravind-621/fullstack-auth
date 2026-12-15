import { Link } from "react-router-dom";

import {
    ArrowRight,
    ShieldCheck,
    LockKeyhole,
    Users,
    UserRound,
    CheckCircle2,
    Fingerprint
} from "lucide-react";

import useAuth from "../hooks/useAuth";

function Home() {
    const { isAuthenticated, isAdmin } = useAuth();

    const features = [
        {
            Icon: ShieldCheck,
            title: "Secure Authentication",
            description:
                "Protected sessions using HTTP-only cookies and server-side authentication."
        },
        {
            Icon: UserRound,
            title: "Personal Dashboard",
            description:
                "Access your profile and manage your account from one simple workspace."
        },
        {
            Icon: LockKeyhole,
            title: "Account Security",
            description:
                "Change your password and recover access to your account."
        },
        {
            Icon: Users,
            title: "Role-Based Access",
            description:
                "Separate experiences for regular users and administrators."
        }
    ];

    return (
        <div className="animate-fade-in">

            <section className="relative overflow-hidden bg-linear-to-br from-white via-indigo-50 to-white">

                <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">

                    <div>

                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700">
                            <ShieldCheck size={16} />
                            YOUR SECURE WORKSPACE
                        </div>

                        <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl">

                            Manage your account with{" "}

                            <span className="text-indigo-600">
                                confidence.
                            </span>

                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                            A modern authentication platform designed
                            to make account management simple,
                            intuitive and secure.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-3">

                            <Link
                                to={
                                    isAuthenticated
                                        ? isAdmin
                                            ? "/admin"
                                            : "/dashboard"
                                        : "/signup"
                                }
                                className="inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-6 py-4 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
                            >
                                {isAuthenticated
                                    ? "Open dashboard"
                                    : "Create free account"
                                }

                                <ArrowRight size={19} />
                            </Link>

                            {!isAuthenticated && (
                                <Link
                                    to="/login"
                                    className="rounded-xl border border-slate-300 bg-white px-6 py-4 font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                    Sign in
                                </Link>
                            )}

                        </div>

                        <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-500">

                            {["Secure sessions", "Easy to use"].map(item => (
                                <span
                                    key={item}
                                    className="flex items-center gap-2"
                                >
                                    <CheckCircle2
                                        size={16}
                                        className="text-emerald-600"
                                    />

                                    {item}
                                </span>
                            ))}

                        </div>

                    </div>

                    <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-2xl shadow-indigo-100 sm:p-10">

                        <div className="flex items-center gap-4 border-b border-slate-100 pb-6">

                            <div className="rounded-2xl bg-indigo-600 p-4 text-white">
                                <Fingerprint size={38} />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold">
                                    Account overview
                                </h2>

                                <p className="text-sm text-slate-500">
                                    Your personal workspace
                                </p>
                            </div>

                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4">

                            {features.map(({ Icon, title }) => (
                                <div
                                    key={title}
                                    className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
                                >
                                    <Icon
                                        size={26}
                                        className="mb-4 text-indigo-600"
                                    />

                                    <p className="text-sm font-semibold">
                                        {title}
                                    </p>

                                </div>
                            ))}

                        </div>

                        <div className="mt-6 rounded-xl bg-indigo-50 p-4 text-sm font-medium text-indigo-700">
                            Everything you need to manage your account.
                        </div>

                    </div>

                </div>

            </section>

            <section className="mx-auto max-w-7xl px-6 py-20">

                <div className="mb-12 text-center">

                    <p className="text-sm font-bold tracking-widest text-indigo-600">
                        FEATURES
                    </p>

                    <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                        Everything in one place
                    </h2>

                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {features.map(({ Icon, title, description }) => (
                        <article
                            key={title}
                            className="rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="mb-5 inline-flex rounded-xl bg-indigo-50 p-3 text-indigo-600">
                                <Icon size={25} />
                            </div>

                            <h3 className="text-lg font-bold">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm leading-relaxed text-slate-500">
                                {description}
                            </p>

                        </article>
                    ))}

                </div>

            </section>

        </div>
    );
}

export default Home;