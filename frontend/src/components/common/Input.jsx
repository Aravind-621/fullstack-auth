import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function Input({
    label,
    name,
    type = "text",
    error,
    className = "",
    ...props
}) {
    const id = useId();
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    return (
        <div className="space-y-1.5">

            <label
                htmlFor={id}
                className="block text-sm font-semibold text-slate-700"
            >
                {label}
            </label>

            <div className="relative">

                <input
                    {...props}
                    id={id}
                    name={name}
                    type={
                        isPassword && showPassword
                            ? "text"
                            : type
                    }
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                        error ? `${id}-error` : undefined
                    }
                    className={`
                        w-full rounded-xl border bg-white
                        px-4 py-3 text-sm outline-none
                        transition-all
                        placeholder:text-slate-400
                        disabled:bg-slate-100
                        focus:ring-4
                        ${isPassword ? "pr-12" : ""}
                        ${
                            error
                                ? "border-red-500 focus:ring-red-100"
                                : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-100"
                        }
                        ${className}
                    `}
                />

                {isPassword && (
                    <button
                        type="button"
                        aria-label={
                            showPassword
                                ? "Hide password"
                                : "Show password"
                        }
                        onClick={() =>
                            setShowPassword(previous => !previous)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                        {showPassword
                            ? <EyeOff size={19} />
                            : <Eye size={19} />
                        }
                    </button>
                )}

            </div>

            {error && (
                <p
                    id={`${id}-error`}
                    className="text-xs font-medium text-red-600"
                >
                    {error}
                </p>
            )}

        </div>
    );
}

export default Input;