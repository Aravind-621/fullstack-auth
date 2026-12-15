import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    UserRound,
    LockKeyhole,
    Users,
    ShieldCheck
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

function Sidebar() {
    const { user, isAdmin } = useAuth();

    const links = [
        {
            to: "/dashboard",
            label: "Overview",
            Icon: LayoutDashboard
        },
        {
            to: "/profile",
            label: "My Profile",
            Icon: UserRound
        },
        {
            to: "/change-password",
            label: "Security",
            Icon: LockKeyhole
        }
    ];

    if (isAdmin) {
        links.push({
            to: "/admin",
            label: "Manage Users",
            Icon: Users
        });
    }

    return (
        <aside className="rounded-2xl border border-slate-200 bg-white p-4 lg:sticky lg:top-28">

            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-5">

                <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-indigo-100 text-lg font-bold text-indigo-700">
                    {user.name.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                    <p className="truncate font-semibold">
                        {user.name}
                    </p>

                    <p className="text-xs text-slate-500">
                        {user.role} account
                    </p>
                </div>

            </div>

            <p className="mb-3 px-3 text-xs font-bold tracking-widest text-slate-400">
                WORKSPACE
            </p>

            <nav className="flex flex-col gap-1.5">

                {links.map(({ to, label, Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) => `
                            flex items-center gap-3
                            rounded-xl px-4 py-3
                            text-sm font-medium
                            ${
                                isActive
                                    ? "bg-indigo-50 text-indigo-700"
                                    : "text-slate-600 hover:bg-slate-50"
                            }
                        `}
                    >
                        <Icon size={19} />
                        {label}
                    </NavLink>
                ))}

            </nav>

            <div className="mt-8 rounded-xl bg-slate-50 p-4">

                <ShieldCheck
                    size={24}
                    className="mb-2 text-indigo-600"
                />

                <p className="text-sm font-semibold">
                    Account security
                </p>

                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Keep your password strong and your account information up to date.
                </p>

            </div>

        </aside>
    );
}

export default Sidebar;