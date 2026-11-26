import type { Request, Response } from "express"
import { Game } from "../models/game.model.ts"

const getGames = async (_req: Request, res: Response) => {
    try {
        const games = await Game.find()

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

        const game = await Game.findById(id)

        if (!game) {
            return res.status(404).json({
                success: false,
                error: "Juego no encontrado"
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
                error: "ID inválido"
            })
        }

        res.status(500).json({
            success: false,
            error: "Error al obtener el juego"
        })
    }
}

export {
    getGames,
    getGameById
}