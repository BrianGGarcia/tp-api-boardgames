import { Router } from "express"
import {
    getGames,
    getGameById,
    createGame,
    updateGame
} from "../controllers/game.controller.ts"

const gamesRouter = Router()

gamesRouter.get("/", getGames)
gamesRouter.get("/:id", getGameById)
gamesRouter.post("/", createGame)
gamesRouter.patch("/:id", updateGame)

export { gamesRouter }