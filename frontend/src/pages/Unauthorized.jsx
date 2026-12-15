import { Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft } from "lucide-react";

function Unauthorized() {
    return (
        <section className="flex min-h-[65vh] flex-col items-center justify-center px-6 py-12 text-center">

            <div className="mb-6 rounded-3xl bg-red-50 p-6 text-red-600">
                <ShieldAlert size={52} />
            </div>

            <h1 className="text-7xl font-extrabold text-slate-900">
                403
            </h1>

            <h2 className="mt-4 text-2xl font-bold">
                Access denied
            </h2>

            <p className="mt-3 max-w-md text-slate-500">
                You do not have permission to access this page.
            </p>

            <Link
                to="/dashboard"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
            >
                <ArrowLeft size={18} />
                Back to dashboard
            </Link>

        </section>
    );
}

export default Unauthorized;