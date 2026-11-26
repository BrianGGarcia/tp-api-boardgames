import { Router } from "express"
import {
    getGames,
    getGameById
} from "../controllers/game.controller.ts"

const gamesRouter = Router()

gamesRouter.get("/", getGames)
gamesRouter.get("/:id", getGameById)

export { gamesRouter }