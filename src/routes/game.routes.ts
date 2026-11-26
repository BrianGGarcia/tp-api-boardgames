import { Router } from "express"
import {
    getGames,
    getGameById,
    createGame,
    updateGame,
    deleteGame
} from "../controllers/game.controller.ts"
import { authMiddleware } from "../middleware/auth.middleware.ts"

const gamesRouter = Router()

gamesRouter.get("/", authMiddleware, getGames)
gamesRouter.get("/:id", authMiddleware, getGameById)
gamesRouter.post("/", authMiddleware, createGame)
gamesRouter.patch("/:id", authMiddleware, updateGame)
gamesRouter.delete("/:id", authMiddleware, deleteGame)

export { gamesRouter }