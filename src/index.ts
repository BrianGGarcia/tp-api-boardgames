import express from "express"
import { connectMongoDb } from "./config/connectMongoDb.ts"
import { gamesRouter } from "./routes/game.routes.ts"
import { usersRouter } from "./routes/user.routes.ts"
import cors from "cors"
import { existsSync } from "node:fs"
import { HTTP_MESSAGES } from "./constants/httpMessages.ts"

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

app.use((_req, res) => {
    res.status(404).json({
        success: false,
        error: HTTP_MESSAGES.ROUTE_NOT_FOUND
    })
})

const startServer = async () => {
    try {
        await connectMongoDb(URI_DB)

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Servidor en escucha en puerto ${PORT}`)
        })
    } catch (error) {
        console.log("No se pudo iniciar el servidor")
        process.exit(1)
    }
}

startServer()