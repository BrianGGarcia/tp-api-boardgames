import type { Request, Response } from "express"
import bcrypt from "bcrypt"
import { User } from "../models/user.model.ts"

const registerUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                error: "Faltan campos obligatorios"
            })
        }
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
                error: "Ya existe un usuario con ese email"
            })
        }

        if (error instanceof Error && error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                error: "Faltan campos obligatorios"
            })
        }

        res.status(500).json({
            success: false,
            error: "Error al registrar el usuario"
        })
    }
}

export { registerUser }