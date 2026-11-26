import mongoose from "mongoose"
import type { IUser } from "../interfaces/user.interface.ts"

const userSchema = new mongoose.Schema<IUser>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, {
    versionKey: false
})

const User = mongoose.model<IUser>("User", userSchema)

export { User }