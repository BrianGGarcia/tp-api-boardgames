import { Router } from "express"
import {
    registerUser,
    loginUser
} from "../controllers/user.controller.ts"

const usersRouter = Router()

usersRouter.post("/register", registerUser)
usersRouter.post("/login", loginUser)

export { usersRouter }