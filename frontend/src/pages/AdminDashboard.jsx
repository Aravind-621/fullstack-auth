import { useEffect, useState } from "react";

import {
    Users,
    ShieldCheck,
    UserRound,
    Search,
    RefreshCw,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

import { getUsersApi } from "../api/user.api";
import { getApiError } from "../utils/errors";

import Button from "../components/common/Button";
import Alert from "../components/common/Alert";
import Loader from "../components/common/Loader";

function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("ALL");

    const [pagination, setPagination] = useState({
        totalUsers: 0,
        totalPages: 1
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refresh, setRefresh] = useState(0);

    const limit = 10;

    useEffect(() => {
        const controller = new AbortController();

        const fetchUsers = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getUsersApi(
                    page,
                    limit,
                    controller.signal
                );

                if (controller.signal.aborted) return;

                if (!Array.isArray(response.data)) {
                    throw new Error("Unexpected API response.");
                }

                const totalPages = Math.max(
                    1,
                    response.pagination?.totalPages || 1
                );

                if (page > totalPages) {
                    setPage(totalPages);
                    return;
                }

                setUsers(response.data);

                setPagination({
                    totalUsers:
                        response.pagination?.totalUsers ??
                        response.data.length,

                    totalPages
                });

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(getApiError(error));
                    setUsers([]);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchUsers();

        return () => controller.abort();

    }, [page, refresh]);

    const filteredUsers = users.filter(user => {
        const term = search.trim().toLowerCase();

        const matchesSearch =
            user.name.toLowerCase().includes(term) ||
            user.email.toLowerCase().includes(term);

        const matchesRole =
            role === "ALL" || user.role === role;

        return matchesSearch && matchesRole;
    });

    const stats = [
        {
            Icon: Users,
            label: "Total registered users",
            value: pagination.totalUsers
        },
        {
            Icon: ShieldCheck,
            label: "Admins on this page",
            value: users.filter(
                user => user.role === "ADMIN"
            ).length
        },
        {
            Icon: UserRound,
            label: "Regular users on this page",
            value: users.filter(
                user => user.role === "USER"
            ).length
        }
    ];

    return (
        <div className="space-y-6">

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold">
                        User Management
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        View and monitor registered user accounts.
                    </p>
                </div>

                <Button
                    variant="outline"
                    disabled={loading}
                    onClick={() => setRefresh(value => value + 1)}
                >
                    <RefreshCw size={17} />
                    Refresh
                </Button>

            </div>

            <Alert message={error} />

            {loading ? (
                <Loader message="Loading registered users..." />
            ) : !error && (
                <>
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

                                <h2 className="mt-2 text-3xl font-bold">
                                    {value}
                                </h2>

                            </article>
                        ))}

                    </div>

                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

                        <div className="space-y-4 p-5">

                            <h2 className="text-lg font-bold">
                                Registered users
                            </h2>

                            <div className="flex flex-wrap gap-3">

                                <div className="relative min-w-48 flex-1">

                                    <Search
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="search"
                                        aria-label="Search current page"
                                        placeholder="Search current page..."
                                        value={search}
                                        onChange={event =>
                                            setSearch(event.target.value)
                                        }
                                        className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                                    />

                                </div>

                                <select
                                    aria-label="Filter by role"
                                    value={role}
                                    onChange={event =>
                                        setRole(event.target.value)
                                    }
                                    className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
                                >
                                    <option value="ALL">
                                        All roles
                                    </option>

                                    <option value="USER">
                                        USER
                                    </option>

                                    <option value="ADMIN">
                                        ADMIN
                                    </option>

                                </select>

                            </div>

                        </div>

                        <div className="overflow-x-auto">

                            <table className="w-full whitespace-nowrap text-left text-sm">

                                <thead className="border-y border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">

                                    <tr>
                                        <th className="px-5 py-4">ID</th>
                                        <th className="px-5 py-4">User</th>
                                        <th className="px-5 py-4">Role</th>
                                        <th className="px-5 py-4">Joined</th>
                                    </tr>

                                </thead>

                                <tbody className="divide-y divide-slate-100">

                                    {filteredUsers.map(user => (
                                        <tr
                                            key={user.id}
                                            className="hover:bg-slate-50"
                                        >

                                            <td className="px-5 py-4 text-slate-500">
                                                #{user.id}
                                            </td>

                                            <td className="px-5 py-4">

                                                <div className="flex items-center gap-3">

                                                    <div className="grid size-10 shrink-0 place-items-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                                                        {user.name.charAt(0).toUpperCase()}
                                                    </div>

                                                    <div>

                                                        <p className="font-semibold">
                                                            {user.name}
                                                        </p>

                                                        <p className="mt-1 text-xs text-slate-500">
                                                            {user.email}
                                                        </p>

                                                    </div>

                                                </div>

                                            </td>

                                            <td className="px-5 py-4">

                                                <span className={`
                                                    rounded-full px-3 py-1
                                                    text-xs font-semibold
                                                    ${
                                                        user.role === "ADMIN"
                                                            ? "bg-violet-100 text-violet-700"
                                                            : "bg-slate-100 text-slate-700"
                                                    }
                                                `}>
                                                    {user.role}
                                                </span>

                                            </td>

                                            <td className="px-5 py-4 text-slate-500">
                                                {user.createdAt
                                                    ? new Date(user.createdAt)
                                                        .toLocaleDateString("en-IN")
                                                    : "—"
                                                }
                                            </td>

                                        </tr>
                                    ))}

                                    {filteredUsers.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={4}
                                                className="px-5 py-12 text-center text-slate-500"
                                            >
                                                No matching users found.
                                            </td>
                                        </tr>
                                    )}

                                </tbody>

                            </table>

                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 p-5">

                            <p className="text-sm text-slate-500">
                                Showing {filteredUsers.length} of {users.length} records on this page
                            </p>

                            <div className="flex items-center gap-3">

                                <Button
                                    variant="outline"
                                    aria-label="Previous page"
                                    disabled={page <= 1}
                                    onClick={() =>
                                        setPage(value => value - 1)
                                    }
                                >
                                    <ChevronLeft size={17} />
                                </Button>

                                <span className="text-sm font-medium">
                                    {page} / {pagination.totalPages}
                                </span>

                                <Button
                                    variant="outline"
                                    aria-label="Next page"
                                    disabled={page >= pagination.totalPages}
                                    onClick={() =>
                                        setPage(value => value + 1)
                                    }
                                >
                                    <ChevronRight size={17} />
                                </Button>

                            </div>

                        </div>

                    </section>

                </>
            )}

        </div>
    );
}

export default AdminDashboard;