export interface IGame {
    title: string
    description?: string
    minPlayers: number
    maxPlayers: number
    playTime?: number
    category?: string
    imageUrl?: string
    status: "owned" | "wishlist"
    favorite: boolean
}