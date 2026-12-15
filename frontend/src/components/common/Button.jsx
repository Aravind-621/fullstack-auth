import { LoaderCircle } from "lucide-react";

function Button({
    children,
    type = "button",
    loading = false,
    disabled = false,
    variant = "primary",
    className = "",
    ...props
}) {
    const variants = {
        primary:
            "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm",

        outline:
            "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",

        danger:
            "bg-red-600 text-white hover:bg-red-700",

        secondary:
            "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
    };

    return (
        <button
            {...props}
            type={type}
            disabled={disabled || loading}
            className={`
                inline-flex items-center justify-center
                gap-2 rounded-xl px-5 py-3
                text-sm font-semibold transition-all
                focus-visible:outline-2
                focus-visible:outline-indigo-600
                disabled:opacity-60
                ${variants[variant]}
                ${className}
            `}
        >
            {loading ? (
                <>
                    <LoaderCircle
                        size={18}
                        className="animate-spin"
                    />

                    Please wait...
                </>
            ) : children}
        </button>
    );
}

export default Button;