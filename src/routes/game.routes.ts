import { Router } from "express"
import { getGames } from "../controllers/game.controller.ts"

const gamesRouter = Router()

gamesRouter.get("/", getGames)

export { gamesRouter }