import express from "express"
import cors from "cors"

const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.get("/api/v1/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() })
})

app.listen(port, () => {
  console.log(`API running at http://localhost:${port}`)
})

export default app
