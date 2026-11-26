import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { HTTP_MESSAGES } from "../constants/httpMessages.ts"

const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                error: HTTP_MESSAGES.TOKEN_NOT_PROVIDED
            })
        }

        const token = authHeader.split(" ")[1]

        if (!token) {
            return res.status(401).json({
                success: false,
                error: HTTP_MESSAGES.TOKEN_NOT_PROVIDED
            })
        }

        const JWT_SECRET = process.env.JWT_SECRET

        if (!JWT_SECRET) {
            throw new Error("No se encontró JWT_SECRET")
        }

        const decoded = jwt.verify(token, JWT_SECRET)

        if (typeof decoded === "string" || !decoded.id) {
            return res.status(401).json({
                success: false,
                error: HTTP_MESSAGES.INVALID_TOKEN_DATA
            })
        }

        res.locals.userId = decoded.id

        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            error: HTTP_MESSAGES.INVALID_TOKEN
        })
    }
}

export { authMiddleware }