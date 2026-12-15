import { Link } from "react-router-dom";

import {
    ShieldCheck,
    UserRound,
    CalendarDays,
    LockKeyhole,
    ArrowRight,
    Users
} from "lucide-react";

import useAuth from "../hooks/useAuth";

function Dashboard() {
    const { user, isAdmin } = useAuth();

    const memberSince = user.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-IN", {
            month: "short",
            year: "numeric"
        })
        : "Not available";

    const stats = [
        {
            Icon: ShieldCheck,
            label: "Session status",
            value: "Authenticated"
        },
        {
            Icon: UserRound,
            label: "Account role",
            value: user.role
        },
        {
            Icon: CalendarDays,
            label: "Member since",
            value: memberSince
        }
    ];

    const actions = [
        {
            to: "/profile",
            Icon: UserRound,
            title: "Edit profile",
            description: "Manage your personal information."
        },
        {
            to: "/change-password",
            Icon: LockKeyhole,
            title: "Account security",
            description: "Update your account password."
        }
    ];

    if (isAdmin) {
        actions.push({
            to: "/admin",
            Icon: Users,
            title: "Manage users",
            description: "View registered user accounts."
        });
    }

    return (
        <div className="space-y-7">

            <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-indigo-950 to-indigo-600 p-8 text-white sm:p-10">

                <div className="absolute -right-16 -top-20 size-64 rounded-full bg-white/10" />

                <div className="relative">

                    <p className="text-xs font-semibold tracking-widest text-indigo-200">
                        YOUR PERSONAL WORKSPACE
                    </p>

                    <h1 className="mt-4 text-3xl font-bold">
                        Welcome back, {user.name}!
                    </h1>

                    <p className="mt-3 text-indigo-200">
                        Here's an overview of your account.
                    </p>

                </div>

            </section>

            <div className="grid gap-4 sm:grid-cols-3">

                {stats.map(({ Icon, label, value }) => (
                    <article
                        key={label}
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <div className="mb-4 inline-flex rounded-xl bg-indigo-50 p-3 text-indigo-600">
                            <Icon size={23} />
                        </div>

                        <p className="text-sm text-slate-500">
                            {label}
                        </p>

                        <h2 className="mt-2 break-all text-lg font-bold">
                            {value}
                        </h2>

                    </article>
                ))}

            </div>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">

                <h2 className="text-xl font-bold">
                    Account information
                </h2>

                <dl className="mt-6 grid gap-6 sm:grid-cols-2">

                    {[
                        ["Full name", user.name],
                        ["Email address", user.email],
                        ["Account ID", user.id],
                        ["Account role", user.role]
                    ].map(([label, value]) => (
                        <div key={label}>

                            <dt className="text-sm text-slate-500">
                                {label}
                            </dt>

                            <dd className="mt-1 break-all font-semibold">
                                {value}
                            </dd>

                        </div>
                    ))}

                </dl>

            </section>

            <h2 className="text-xl font-bold">
                Quick actions
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">

                {actions.map(({ to, Icon, title, description }) => (
                    <Link
                        key={to}
                        to={to}
                        className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-indigo-400 hover:shadow-md"
                    >
                        <Icon
                            size={26}
                            className="text-indigo-600"
                        />

                        <h3 className="mt-4 font-bold">
                            {title}
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            {description}
                        </p>

                        <ArrowRight className="ml-auto mt-4 text-indigo-600 transition-transform group-hover:translate-x-1" />

                    </Link>
                ))}

            </div>

        </div>
    );
}

export default Dashboard;