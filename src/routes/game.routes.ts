import { Router } from "express"
import {
    getGames,
    getGameById,
    createGame
} from "../controllers/game.controller.ts"

const gamesRouter = Router()

gamesRouter.get("/", getGames)
gamesRouter.get("/:id", getGameById)
gamesRouter.post("/", createGame)

export { gamesRouter }