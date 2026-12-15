import {
    CircleAlert,
    CircleCheck,
    Info
} from "lucide-react";

function Alert({ type = "error", message }) {
    if (!message) return null;

    const styles = {
        error: {
            Icon: CircleAlert,
            className: "bg-red-50 border-red-200 text-red-700"
        },

        success: {
            Icon: CircleCheck,
            className: "bg-emerald-50 border-emerald-200 text-emerald-700"
        },

        info: {
            Icon: Info,
            className: "bg-blue-50 border-blue-200 text-blue-700"
        }
    };

    const { Icon, className } = styles[type] || styles.info;

    return (
        <div
            role={type === "error" ? "alert" : "status"}
            className={`
                flex items-start gap-3 rounded-xl
                border p-4 text-sm
                ${className}
            `}
        >
            <Icon size={19} className="mt-0.5 shrink-0" />

            <p>{message}</p>
        </div>
    );
}

export default Alert;