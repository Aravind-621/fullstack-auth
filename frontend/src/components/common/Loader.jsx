import { LoaderCircle } from "lucide-react";

function Loader({ message = "Loading..." }) {
    return (
        <div
            role="status"
            className="flex min-h-48 flex-col items-center justify-center gap-4 p-8"
        >
            <LoaderCircle
                size={36}
                className="animate-spin text-indigo-600"
            />

            <p className="text-sm font-medium text-slate-500">
                {message}
            </p>
        </div>
    );
}

export default Loader;