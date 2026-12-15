import { z } from "zod";

export const updateProfileSchema = z
    .object({

        name: z
            .string()
            .trim()
            .min(2, "Name must contain at least 2 characters")
            .max(100, "Name cannot exceed 100 characters")
            .optional(),

        email: z
            .string()
            .trim()
            .toLowerCase()
            .email("Invalid email address")
            .max(191, "Email cannot exceed 191 characters")
            .optional(),

    })
    .strict()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: "Provide at least one field to update",
        }
    );