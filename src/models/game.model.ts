import mongoose from "mongoose"
import type { IGame } from "../interfaces/game.interface.ts"

const gameSchema = new mongoose.Schema<IGame>({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    minPlayers: {
        type: Number,
        required: true,
        min: 1
    },
    maxPlayers: {
        type: Number,
        required: true,
        min: 1
    },
    playTime: {
        type: Number,
        min: 1
    },
    category: {
        type: String
    },
    imageUrl: {
        type: String
    },
    status: {
        type: String,
        enum: ["owned", "wishlist"],
        default: "owned"
    },
    favorite: {
        type: Boolean,
        default: false
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {
    versionKey: false
})

gameSchema.index(
    { owner: 1, title: 1 },
    { unique: true }
)

const Game = mongoose.model<IGame>("Game", gameSchema)

export { Game }