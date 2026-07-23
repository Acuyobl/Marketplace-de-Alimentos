import express from "express"
import cors from "cors"
import authRoutes from "./routes/auth"
import categoryRoutes from "./routes/categories"
import productRoutes from "./routes/products"

const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.get("/api/v1/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() })
})

app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/categories", categoryRoutes)
app.use("/api/v1/products", productRoutes)

app.listen(port, () => {
  console.log(`API running at http://localhost:${port}`)
})

export default app
