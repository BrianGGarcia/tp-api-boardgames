import type { Types } from "mongoose"

export interface IGame {
    title: string
    description?: string
    minPlayers: number
    maxPlayers: number
    playTime?: number | null
    category?: string
    imageUrl?: string
    status: "owned" | "wishlist"
    favorite: boolean
    owner: Types.ObjectId
}