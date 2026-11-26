import { Router } from "express"
import {
    getGames,
    getGameById,
    createGame,
    updateGame,
    deleteGame
} from "../controllers/game.controller.ts"

const gamesRouter = Router()

gamesRouter.get("/", getGames)
gamesRouter.get("/:id", getGameById)
gamesRouter.post("/", createGame)
gamesRouter.patch("/:id", updateGame)
gamesRouter.delete("/:id", deleteGame)

export { gamesRouter }