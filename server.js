import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import reservaRoutes from "./routes/reservaRoutes.js";
import sugerenciaRoutes from "./routes/sugerenciaRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Conectar a MongoDB
connectDB();

// Middlewares
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/reservas", reservaRoutes);
app.use("/api/sugerencias", sugerenciaRoutes);

app.get("/", (req, res) => {
    res.send("🚀 Servidor Sabores del Pacífico Backend funcionando correctamente!");
});

// Manejo de errores
app.use((err, req, res, next) => {
    console.error("❌ Error:", err.stack);
    res.status(500).json({ 
        message: "Error interno del servidor",
        error: err.message 
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});