import express from "express";
import { 
    crearReserva, 
    obtenerReservas, 
    obtenerReservaPorId,
    actualizarReserva,
    eliminarReserva 
} from "../controllers/reservaController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Todas las rutas requieren autenticación
router.use(verifyToken);

// Crear nueva reserva
router.post("/", crearReserva);

// Obtener todas las reservas del usuario
router.get("/", obtenerReservas);

// Obtener una reserva por ID
router.get("/:id", obtenerReservaPorId);

// Actualizar reserva
router.put("/:id", actualizarReserva);

// Eliminar reserva
router.delete("/:id", eliminarReserva);

export default router;