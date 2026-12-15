import { Check, Circle } from "lucide-react";

function PasswordStrength({ password = "" }) {
    const requirements = [
        {
            label: "At least 8 characters",
            valid: password.length >= 8
        },
        {
            label: "One uppercase letter",
            valid: /[A-Z]/.test(password)
        },
        {
            label: "One lowercase letter",
            valid: /[a-z]/.test(password)
        },
        {
            label: "One number",
            valid: /[0-9]/.test(password)
        },
        {
            label: "One special character",
            valid: /[^A-Za-z0-9\s]/.test(password)
        }
    ];

    const score = requirements.filter(
        item => item.valid
    ).length;

    const colors = [
        "bg-slate-200",
        "bg-red-500",
        "bg-orange-500",
        "bg-amber-500",
        "bg-blue-500",
        "bg-emerald-500"
    ];

    return (
        <div className="space-y-3 rounded-xl bg-slate-50 p-4">

            <div className="flex justify-between text-xs font-medium">
                <span>Password requirements</span>

                <span>{score}/5 met</span>
            </div>

            <div className="flex gap-1.5">

                {requirements.map((item, index) => (
                    <div
                        key={item.label}
                        className={`
                            h-1.5 flex-1 rounded-full
                            ${
                                index < score
                                    ? colors[score]
                                    : "bg-slate-200"
                            }
                        `}
                    />
                ))}

            </div>

            {requirements.map(item => (
                <div
                    key={item.label}
                    className={`
                        flex items-center gap-2 text-xs
                        ${
                            item.valid
                                ? "text-emerald-600"
                                : "text-slate-500"
                        }
                    `}
                >
                    {item.valid
                        ? <Check size={14} />
                        : <Circle size={12} />
                    }

                    {item.label}
                </div>
            ))}

        </div>
    );
}

export default PasswordStrength;