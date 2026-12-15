import { z } from "zod";

// Signup validation
export const signupSchema = z.strictObject({

    name: z.string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .max(100, "Name cannot exceed 100 characters"),

    email: z.string()
        .trim()
        .toLowerCase()
        .max(191, "Email is too long")
        .pipe(z.email("Invalid email address")),

    password: z.string()
        .min(8, "Password must be at least 8 characters")
        .max(72, "Password is too long")
        .regex(
            /[A-Z]/,
            "Password must contain an uppercase letter"
        )
        .regex(
            /[a-z]/,
            "Password must contain a lowercase letter"
        )
        .regex(
            /[0-9]/,
            "Password must contain a number"
        )
        .regex(
            /[^A-Za-z0-9\s]/,
            "Password must contain a special character"
        )
        .refine(
            (password) =>
                Buffer.byteLength(password, "utf8") <= 72,
            "Password cannot exceed 72 bytes"
        ),

    confirmPassword: z.string()
        .min(1, "Confirm password is required")
        .max(72, "Confirm password is too long"),

}).refine(
    (data) => data.password === data.confirmPassword,
    {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    }
);


// Login validation
export const loginSchema = z.strictObject({

    email: z.string()
        .trim()
        .toLowerCase()
        .max(191, "Email is too long")
        .pipe(z.email("Invalid email address")),

    password: z.string()
        .min(1, "Password is required")
        .max(72, "Password is too long")
        .refine(
            (password) =>
                Buffer.byteLength(password, "utf8") <= 72,
            "Password cannot exceed 72 bytes"
        ),
});

export const changePasswordSchema = z.object({
    currentPassword: z
        .string()
        .min(1, "Current password is required")
        .max(72, "Current password is too long")
        .refine(
            (value) => Buffer.byteLength(value, "utf8") <= 72,
            "Current password cannot exceed 72 bytes"
        ),

    newPassword: z
        .string()
        .min(8, "Password must contain at least 8 characters")
        .max(72, "Password is too long")
        .regex(/[A-Z]/, "Password must contain an uppercase letter")
        .regex(/[a-z]/, "Password must contain a lowercase letter")
        .regex(/[0-9]/, "Password must contain a number")
        .regex(
            /[^A-Za-z0-9\s]/,
            "Password must contain a special character"
        )
        .refine(
            (value) => Buffer.byteLength(value, "utf8") <= 72,
            "Password cannot exceed 72 bytes"
        ),

    confirmPassword: z
        .string()
        .min(1, "Confirm password is required")
        .max(72, "Confirm password is too long"),

})
    .strict()
    .refine(
        (data) => data.newPassword === data.confirmPassword,
        {
            message: "New password and confirm password do not match",
            path: ["confirmPassword"],
        }
    )
    .refine(
        (data) => data.currentPassword !== data.newPassword,
        {
            message: "New password must differ from current password",
            path: ["newPassword"],
        }
    );

export const forgotPasswordSchema = z.object({

        email: z
            .string()
            .trim()
            .toLowerCase()
            .email("Invalid email address")
            .max(191, "Email is too long"),

    })
    .strict();

export const resetPasswordSchema = z.object({

        token: z
            .string()
            .regex(
                /^[a-f0-9]{64}$/,
                "Invalid password reset token"
            ),

        newPassword: z
            .string()
            .min(
                8,
                "Password must contain at least 8 characters"
            )
            .max(72, "Password is too long")
            .regex(
                /[A-Z]/,
                "Password must contain an uppercase letter"
            )
            .regex(
                /[a-z]/,
                "Password must contain a lowercase letter"
            )
            .regex(
                /[0-9]/,
                "Password must contain a number"
            )
            .regex(
                /[^A-Za-z0-9\s]/,
                "Password must contain a special character"
            )
            .refine(
                (value) =>
                    Buffer.byteLength(value, "utf8") <= 72,

                "Password cannot exceed 72 bytes"
            ),

        confirmPassword: z
            .string()
            .min(1, "Confirm password is required")
            .max(72, "Confirm password is too long"),

    })
    .strict()
    .refine(

        (data) =>
            data.newPassword === data.confirmPassword,

        {
            message: "Passwords do not match",
            path: ["confirmPassword"],
        }
    );    