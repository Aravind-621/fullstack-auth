import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
    ShieldCheck,
    Menu,
    X,
    LogOut
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import Button from "../common/Button";
import Alert from "../common/Alert";
import { getApiError } from "../../utils/errors";

function Navbar() {
    const {
        user,
        loading,
        isAuthenticated,
        isAdmin,
        logout
    } = useAuth();

    const navigate = useNavigate();

    const [open, setOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);
    const [error, setError] = useState("");

    const links = [
        { to: "/", label: "Home" }
    ];

    if (!loading && isAuthenticated) {
        links.push(
            { to: "/dashboard", label: "Dashboard" },
            { to: "/profile", label: "Profile" }
        );

        if (isAdmin) {
            links.push({
                to: "/admin",
                label: "Admin"
            });
        }
    }

    const handleLogout = async () => {
        try {
            setLoggingOut(true);
            setError("");

            await logout();

            setOpen(false);

            navigate("/login", {
                replace: true,
                state: {
                    message: "Logged out successfully."
                }
            });

        } catch (error) {
            setError(getApiError(error));

        } finally {
            setLoggingOut(false);
        }
    };

    const renderLinks = () => (
        <>
            {links.map(link => (
                <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) => `
                        rounded-lg px-4 py-2
                        text-sm font-medium
                        ${
                            isActive
                                ? "bg-indigo-50 text-indigo-700"
                                : "text-slate-600 hover:bg-slate-100"
                        }
                    `}
                >
                    {link.label}
                </NavLink>
            ))}

            {!loading && (
                isAuthenticated ? (
                    <>
                        <div className="flex items-center gap-2 px-2">

                            <div className="grid size-9 place-items-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                                {user.name.charAt(0).toUpperCase()}
                            </div>

                            <span className="max-w-32 truncate text-sm">
                                {user.name}
                            </span>

                        </div>

                        <Button
                            variant="outline"
                            loading={loggingOut}
                            onClick={handleLogout}
                        >
                            <LogOut size={16} />
                            Logout
                        </Button>
                    </>
                ) : (
                    <>
                        <Link
                            to="/login"
                            onClick={() => setOpen(false)}
                            className="px-4 py-2 text-sm font-semibold text-slate-700"
                        >
                            Sign in
                        </Link>

                        <Link
                            to="/signup"
                            onClick={() => setOpen(false)}
                            className="rounded-xl bg-indigo-600 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-indigo-700"
                        >
                            Get started
                        </Link>
                    </>
                )
            )}
        </>
    );

    return (
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">

            <nav className="mx-auto max-w-7xl px-4 sm:px-6">

                <div className="flex h-20 items-center justify-between">

                    <Link
                        to="/"
                        className="flex items-center gap-3"
                    >
                        <div className="rounded-xl bg-indigo-600 p-2.5 text-white">
                            <ShieldCheck size={25} />
                        </div>

                        <span className="text-xl font-extrabold">
                            Auth<span className="text-indigo-600">App</span>
                        </span>
                    </Link>

                    <div className="hidden items-center gap-2 lg:flex">
                        {renderLinks()}
                    </div>

                    <button
                        type="button"
                        aria-label="Toggle navigation"
                        aria-expanded={open}
                        onClick={() => setOpen(value => !value)}
                        className="rounded-lg p-2 lg:hidden"
                    >
                        {open ? <X /> : <Menu />}
                    </button>

                </div>

                {open && (
                    <div className="flex flex-col gap-2 pb-5 lg:hidden">
                        {renderLinks()}
                    </div>
                )}

                {error && (
                    <div className="pb-4">
                        <Alert message={error} />
                    </div>
                )}

            </nav>

        </header>
    );
}

export default Navbar;