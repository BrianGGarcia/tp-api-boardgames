import { z } from "zod"

const gameSchema = z.object({
    title: z
        .string({ error: "El título es obligatorio" })
        .trim()
        .min(1, "El título es obligatorio")
        .max(100, "El título no puede superar los 100 caracteres"),

    description: z
        .string({ error: "La descripción debe ser texto" })
        .trim()
        .max(2000, "La descripción no puede superar los 2000 caracteres")
        .optional(),

    minPlayers: z
        .number({ error: "El mínimo de jugadores debe ser un número" })
        .int("El mínimo de jugadores debe ser un número entero")
        .min(1, "El mínimo de jugadores debe ser al menos 1"),

    maxPlayers: z
        .number({ error: "El máximo de jugadores debe ser un número" })
        .int("El máximo de jugadores debe ser un número entero")
        .min(1, "El máximo de jugadores debe ser al menos 1"),

    playTime: z
        .number({ error: "La duración debe ser un número" })
        .int("La duración debe ser un número entero")
        .min(1, "La duración debe ser al menos 1 minuto")
        .nullable()
        .optional(),

    category: z
        .string({ error: "La categoría debe ser texto" })
        .trim()
        .max(50, "La categoría no puede superar los 50 caracteres")
        .optional(),

    imageUrl: z
        .string({ error: "La URL de la imagen debe ser texto" })
        .trim()
        .url("La URL de la imagen no es válida")
        .or(z.literal(""))
        .optional(),

    status: z
        .enum(["owned", "wishlist"], { error: "El estado debe ser owned o wishlist" })
        .optional(),

    favorite: z
        .boolean({ error: "Favorito debe ser true o false" })
        .optional()
})

export { gameSchema }