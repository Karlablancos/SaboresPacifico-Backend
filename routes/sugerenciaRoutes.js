import express from "express";
import { 
    crearSugerencia, 
    obtenerSugerencias, 
    obtenerSugerenciaPorId 
} from "../controllers/sugerenciaController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Todas las rutas requieren autenticación
router.use(verifyToken);

// Crear nueva sugerencia
router.post("/", crearSugerencia);

// Obtener todas las sugerencias del usuario
router.get("/", obtenerSugerencias);

// Obtener una sugerencia por ID
router.get("/:id", obtenerSugerenciaPorId);

export default router;