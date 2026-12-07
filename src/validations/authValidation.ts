import { z } from "zod";

export const authSchemaValidation = z.object({
    firstName: z.string().min(4, "First name must contain at least 4 characters").max(20),
    lastName: z.string().min(4, "First name must contain at least 2 characters").max(20),
    email: z.string().email("Please provide a valid email"),
    password: z.string()
        .min(8, "Password must contain at least 8 characters")
        .regex(/[A-Z]/, "Must contain an uppercase letter")
        .regex(/[a-z]/, "Must contain a lowercase letter")
        .regex(/[0-9]/, "Must contain a number")
})