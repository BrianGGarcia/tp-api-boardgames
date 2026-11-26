import { Router } from "express"
import { registerUser } from "../controllers/user.controller.ts"

const usersRouter = Router()

usersRouter.post("/register", registerUser)

export { usersRouter }