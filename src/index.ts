import express from "express"
import { connectMongoDb } from "./config/connectMongoDb.ts"
import { gamesRouter } from "./routes/game.routes.ts"
import { usersRouter } from "./routes/user.routes.ts"
import cors from "cors"
import { existsSync } from "node:fs"

if (existsSync(".env")) {
    process.loadEnvFile()
}

const PORT = Number(process.env.PORT) || 3000
const URI_DB = process.env.URI_DB

const app = express()

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://tp-frontend-boardgames.vercel.app"
    ]
}))
app.use(express.json())

app.use("/games", gamesRouter)
app.use("/users", usersRouter)

app.get("/", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "API Boardgames funcionando"
    })
})

app.listen(PORT, "0.0.0.0", () => {
    connectMongoDb(URI_DB)
    console.log(`Servidor en escucha en puerto ${PORT}`)
})