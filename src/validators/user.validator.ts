import { z } from "zod"

const registerSchema = z.object({
    name: z
        .string({ error: "El nombre es obligatorio" })
        .trim()
        .min(2, "El nombre debe tener al menos 2 caracteres"),

    email: z
        .string({ error: "El email es obligatorio" })
        .trim()
        .toLowerCase()
        .email("El email no es válido"),

    password: z
        .string({ error: "La contraseña es obligatoria" })
        .min(6, "La contraseña debe tener al menos 6 caracteres")
})

const loginSchema = z.object({
    email: z
        .string({ error: "El email es obligatorio" })
        .trim()
        .toLowerCase()
        .email("El email no es válido"),

    password: z
        .string({ error: "La contraseña es obligatoria" })
        .min(1, "La contraseña es obligatoria")
})

export { registerSchema, loginSchema }