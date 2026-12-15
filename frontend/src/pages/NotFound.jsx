import { Link } from "react-router-dom";
import { Compass, Home } from "lucide-react";

function NotFound() {
    return (
        <section className="flex min-h-[65vh] flex-col items-center justify-center px-6 py-12 text-center">

            <div className="mb-6 rounded-3xl bg-indigo-50 p-6 text-indigo-600">
                <Compass size={52} />
            </div>

            <h1 className="text-7xl font-extrabold">
                404
            </h1>

            <h2 className="mt-4 text-2xl font-bold">
                Page not found
            </h2>

            <p className="mt-3 max-w-md text-slate-500">
                The page you are looking for does not exist
                or may have been moved.
            </p>

            <Link
                to="/"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
            >
                <Home size={18} />
                Return home
            </Link>

        </section>
    );
}

export default NotFound;