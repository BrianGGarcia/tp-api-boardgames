import type { Request, Response } from "express"
import { Game } from "../models/game.model.ts"
import { HTTP_MESSAGES } from "../constants/httpMessages.ts"
import { gameSchema } from "../validators/game.validator.ts"
import { DEFAULT_CATEGORIES } from "../constants/categories.ts"

const escapeRegex = (text: string) => {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

const getGames = async (req: Request, res: Response) => {
    try {
        const { status, favorite, title, category, sortBy, order } = req.query
        const userId = res.locals.userId
        const filters: Record<string, unknown> = {
            owner: userId
        }

        if (status) {
            filters.status = status
        }

        if (favorite) {
            filters.favorite = favorite === "true"
        }

        if (typeof title === "string") {
            const words = title
                .trim()
                .split(/\s+/)
                .filter(Boolean)

            if (words.length > 0) {
                filters.$and = words.map((word) => ({
                    title: {
                        $regex: escapeRegex(word),
                        $options: "i"
                    }
                }))
            }
        }

        if (typeof category === "string") {
            const defaultCategories = [
                "Estrategia",
                "Aventura",
                "Familiar",
                "Party",
                "Cooperativo",
                "Cartas",
                "Construcción de mazos",
                "Gestión",
                "Deducción",
                "Abstracto"
            ]

            if (category === "Otro") {
                filters.category = {
                    $nin: defaultCategories
                }
            } else {
                filters.category = category
            }
        }

        const sortOptions: Record<string, 1 | -1> = {}

        const allowedSortFields = [
            "title",
            "playTime",
            "minPlayers"
        ]

        if (
            typeof sortBy === "string" &&
            allowedSortFields.includes(sortBy)
        ) {
            sortOptions[sortBy] = order === "desc" ? -1 : 1
        }

        const games = await Game.find(filters).sort(sortOptions)

        res.status(200).json({
            success: true,
            data: games
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Error al obtener los juegos"
        })
    }
}

const getGameById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id
        const userId = res.locals.userId

        const game = await Game.findOne({
            _id: id,
            owner: userId
        })

        if (!game) {
            return res.status(404).json({
                success: false,
                error: HTTP_MESSAGES.GAME_NOT_FOUND
            })
        }

        res.status(200).json({
            success: true,
            data: game
        })
    } catch (error) {
        if (error instanceof Error && error.name === "CastError") {
            return res.status(400).json({
                success: false,
                error: HTTP_MESSAGES.INVALID_ID
            })
        }

        res.status(500).json({
            success: false,
            error: "Error al obtener el juego"
        })
    }
}

const createGame = async (req: Request, res: Response) => {
    try {
        const validation = gameSchema.safeParse(req.body)

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: validation.error.issues[0].message,
                details: validation.error.issues.map((issue) => ({
                    field: issue.path[0],
                    message: issue.message
                }))
            })
        }

        const body = validation.data
        const userId = res.locals.userId

        if (body.maxPlayers < body.minPlayers) {
            return res.status(400).json({
                success: false,
                error: HTTP_MESSAGES.INVALID_PLAYER_RANGE
            })
        }

        const newGame = await Game.create({
            ...body,
            favorite: body.status === "wishlist" ? false : body.favorite,
            owner: userId
        })

        res.status(201).json({
            success: true,
            data: newGame
        })
    } catch (error) {
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === 11000
        ) {
            return res.status(409).json({
                success: false,
                error: "Ya existe un juego con ese título"
            })
        }

        if (error instanceof Error && error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                error: "Faltan campos obligatorios o hay datos inválidos"
            })
        }

        res.status(500).json({
            success: false,
            error: "Error al crear el juego"
        })
    }
}

const updateGame = async (req: Request, res: Response) => {
    try {
        const id = req.params.id
        const validation = gameSchema.partial().safeParse(req.body)

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: validation.error.issues[0].message,
                details: validation.error.issues.map((issue) => ({
                    field: issue.path[0],
                    message: issue.message
                }))
            })
        }

        const body = validation.data

        if (Object.keys(body).length === 0) {
            return res.status(400).json({
                success: false,
                error: "Debes enviar al menos un campo para actualizar"
            })
        }

        const userId = res.locals.userId

        const currentGame = await Game.findOne({
            _id: id,
            owner: userId
        })

        if (!currentGame) {
            return res.status(404).json({
                success: false,
                error: HTTP_MESSAGES.GAME_NOT_FOUND
            })
        }

        const finalStatus = body.status ?? currentGame.status

        if (finalStatus === "wishlist") {
            body.favorite = false
        }

        const minPlayers = body.minPlayers ?? currentGame.minPlayers
        const maxPlayers = body.maxPlayers ?? currentGame.maxPlayers

        if (maxPlayers < minPlayers) {
            return res.status(400).json({
                success: false,
                error: HTTP_MESSAGES.INVALID_PLAYER_RANGE
            })
        }

        const updatedGame = await Game.findOneAndUpdate(
            {
                _id: id,
                owner: userId
            },
            body,
            {
                returnDocument: "after",
                runValidators: true
            }
        )

        if (!updatedGame) {
            return res.status(404).json({
                success: false,
                error: HTTP_MESSAGES.GAME_NOT_FOUND
            })
        }

        res.status(200).json({
            success: true,
            data: updatedGame
        })
    } catch (error) {
        if (error instanceof Error && error.name === "CastError") {
            return res.status(400).json({
                success: false,
                error: HTTP_MESSAGES.INVALID_ID
            })
        }

        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === 11000
        ) {
            return res.status(409).json({
                success: false,
                error: "Ya existe un juego con ese título"
            })
        }

        if (error instanceof Error && error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                error: "Datos inválidos"
            })
        }

        res.status(500).json({
            success: false,
            error: "Error al actualizar el juego"
        })
    }
}

const deleteGame = async (req: Request, res: Response) => {
    try {
        const id = req.params.id

        const userId = res.locals.userId

        const deletedGame = await Game.findOneAndDelete({
            _id: id,
            owner: userId
        })

        if (!deletedGame) {
            return res.status(404).json({
                success: false,
                error: HTTP_MESSAGES.GAME_NOT_FOUND
            })
        }

        res.status(200).json({
            success: true,
            message: "Juego eliminado correctamente"
        })
    } catch (error) {
        if (error instanceof Error && error.name === "CastError") {
            return res.status(400).json({
                success: false,
                error: HTTP_MESSAGES.INVALID_ID
            })
        }

        res.status(500).json({
            success: false,
            error: "Error al eliminar el juego"
        })
    }
}

export {
    getGames,
    getGameById,
    createGame,
    updateGame,
    deleteGame
}