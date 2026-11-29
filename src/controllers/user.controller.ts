import type { Request, Response } from "express"
import bcrypt from "bcrypt"
import { User } from "../models/user.model.ts"
import jwt from "jsonwebtoken"
import { HTTP_MESSAGES } from "../constants/httpMessages.ts"
import { registerSchema, loginSchema } from "../validators/user.validator.ts"

const registerUser = async (req: Request, res: Response) => {
    try {
        const validation = registerSchema.safeParse(req.body)

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: validation.error.issues[0].message,
                details: validation.error.issues.map((issue) => ({
                    field: issue.path[0],
                    message: issue.message
                }))
            })
        }

        const { name, email, password } = validation.data

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        })

        res.status(201).json({
            success: true,
            data: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        })
    } catch (error) {
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === 11000
        ) {
            return res.status(409).json({
                success: false,
                error: HTTP_MESSAGES.EMAIL_ALREADY_EXISTS
            })
        }

        if (error instanceof Error && error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                error: HTTP_MESSAGES.REQUIRED_FIELDS
            })
        }

        res.status(500).json({
            success: false,
            error: "Error al registrar el usuario"
        })
    }
}

const loginUser = async (req: Request, res: Response) => {
    try {
        const validation = loginSchema.safeParse(req.body)

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: validation.error.issues[0].message,
                details: validation.error.issues.map((issue) => ({
                    field: issue.path[0],
                    message: issue.message
                }))
            })
        }

        const { email, password } = validation.data

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(401).json({
                success: false,
                error: HTTP_MESSAGES.INVALID_CREDENTIALS
            })
        }

        const validPassword = await bcrypt.compare(
            password,
            user.password
        )

        if (!validPassword) {
            return res.status(401).json({
                success: false,
                error: HTTP_MESSAGES.INVALID_CREDENTIALS
            })
        }

        const JWT_SECRET = process.env.JWT_SECRET

        if (!JWT_SECRET) {
            throw new Error("No se encontró JWT_SECRET")
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email
            },
            JWT_SECRET,
            {
                expiresIn: "1h"
            }
        )

        res.status(200).json({
            success: true,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                token
            }
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Error al iniciar sesión"
        })
    }
}

export {
    registerUser,
    loginUser
}