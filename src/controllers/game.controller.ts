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

export { getGames }