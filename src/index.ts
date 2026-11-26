import express from "express"
import { connectMongoDb } from "./config/connectMongoDb.ts"

process.loadEnvFile()

const PORT = process.env.PORT
const URI_DB = process.env.URI_DB

const app = express()

app.use(express.json())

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