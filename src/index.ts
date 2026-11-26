import express from "express"
import { connectMongoDb } from "./config/connectMongoDb.ts"
import { gamesRouter } from "./routes/game.routes.ts"
import { usersRouter } from "./routes/user.routes.ts"
import cors from "cors"

process.loadEnvFile()

const PORT = process.env.PORT
const URI_DB = process.env.URI_DB

const app = express()

app.use(cors())
app.use(express.json())

app.use("/games", gamesRouter)
app.use("/users", usersRouter)

app.get("/", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "API Boardgames funcionando"
    })
})

app.listen(PORT, () => {
    connectMongoDb(URI_DB)
    console.log(`Servidor en escucha en http://localhost:${PORT}`)
})