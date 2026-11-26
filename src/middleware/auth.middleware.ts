import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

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
                error: "Token no proporcionado"
            })
        }

        const token = authHeader.split(" ")[1]

        if (!token) {
            return res.status(401).json({
                success: false,
                error: "Token no proporcionado"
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
                error: "Token inválido"
            })
        }

        res.locals.userId = decoded.id

        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            error: "Token inválido o expirado"
        })
    }
}

export { authMiddleware }