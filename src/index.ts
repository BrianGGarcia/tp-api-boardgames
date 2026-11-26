import express from "express"

const app = express()

const PORT = 3000

app.use(express.json())

app.get("/", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "API Boardgames funcionando"
    })
})

app.listen(PORT, () => {
    console.log(`Servidor en escucha en http://localhost:${PORT}`)
})