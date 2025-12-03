import Reserva from "../models/Reserva.js";
import User from "../models/User.js";

export const crearReserva = async (req, res) => {
    try {
        const { fecha, hora, personas, mensaje } = req.body;

        // Validar campos requeridos
        if (!fecha || !hora || !personas) {
            return res.status(400).json({ 
                message: "Todos los campos obligatorios deben ser proporcionados" 
            });
        }

        if (personas < 1) {
            return res.status(400).json({ 
                message: "El número de personas debe ser al menos 1" 
            });
        }

        // Obtener datos del usuario del token (req.user viene del middleware)
        const usuario = await User.findById(req.user.id);
        
        console.log("✅ Usuario encontrado:", usuario);
        console.log("✅ Nombre del usuario:", usuario?.name);
        
        if (!usuario) {
            return res.status(404).json({ 
                message: "Usuario no encontrado" 
            });
        }

        if (!usuario.name) {
            return res.status(400).json({ 
                message: "El usuario no tiene nombre registrado" 
            });
        }

        // Crear reserva con datos del usuario autenticado
        const nuevaReserva = new Reserva({
            nombreCompleto: usuario.name,
            correo: usuario.email,
            telefono: "",
            fecha,
            hora,
            personas,
            mensaje: mensaje || "",
            estado: "CONFIRMADA",
            userId: usuario._id
        });

        await nuevaReserva.save();

        res.status(201).json({
            message: "Reserva creada exitosamente",
            reserva: {
                id: nuevaReserva._id.toString(),  // ✅ CONVERTIDO A STRING
                nombreCompleto: nuevaReserva.nombreCompleto,
                correo: nuevaReserva.correo,
                telefono: nuevaReserva.telefono,
                fecha: nuevaReserva.fecha,
                hora: nuevaReserva.hora,
                personas: nuevaReserva.personas,
                mensaje: nuevaReserva.mensaje,
                estado: nuevaReserva.estado,
                createdAt: nuevaReserva.createdAt
            }
        });
    } catch (error) {
        console.error("❌ Error al crear reserva:", error);
        res.status(500).json({ 
            message: "Error al crear la reserva",
            error: error.message 
        });
    }
};

export const obtenerReservas = async (req, res) => {
    try {
        // Obtener solo las reservas del usuario autenticado
        const reservas = await Reserva.find({ userId: req.user.id })
            .sort({ createdAt: -1 });

        res.json({
            message: "Reservas obtenidas exitosamente",
            count: reservas.length,
            reservas: reservas.map(r => ({
                id: r._id.toString(),  // ✅ CONVERTIDO A STRING
                nombreCompleto: r.nombreCompleto,
                correo: r.correo,
                telefono: r.telefono,
                fecha: r.fecha,
                hora: r.hora,
                personas: r.personas,
                mensaje: r.mensaje,
                estado: r.estado,
                createdAt: r.createdAt,
                updatedAt: r.updatedAt
            }))
        });
    } catch (error) {
        console.error("❌ Error al obtener reservas:", error);
        res.status(500).json({ 
            message: "Error al obtener las reservas",
            error: error.message 
        });
    }
};

export const obtenerReservaPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const reserva = await Reserva.findOne({ 
            _id: id, 
            userId: req.user.id
        });

        if (!reserva) {
            return res.status(404).json({ 
                message: "Reserva no encontrada" 
            });
        }

        res.json({
            message: "Reserva obtenida exitosamente",
            reserva: {
                id: reserva._id.toString(),  // ✅ CONVERTIDO A STRING
                nombreCompleto: reserva.nombreCompleto,
                correo: reserva.correo,
                telefono: reserva.telefono,
                fecha: reserva.fecha,
                hora: reserva.hora,
                personas: reserva.personas,
                mensaje: reserva.mensaje,
                estado: reserva.estado,
                createdAt: reserva.createdAt,
                updatedAt: reserva.updatedAt
            }
        });
    } catch (error) {
        console.error("❌ Error al obtener reserva:", error);
        res.status(500).json({ 
            message: "Error al obtener la reserva",
            error: error.message 
        });
    }
};

export const actualizarReserva = async (req, res) => {
    try {
        const { id } = req.params;
        const { fecha, hora, personas, mensaje } = req.body;

        const reserva = await Reserva.findOne({ 
            _id: id, 
            userId: req.user.id
        });

        if (!reserva) {
            return res.status(404).json({ 
                message: "Reserva no encontrada" 
            });
        }

        // Actualizar solo los campos proporcionados
        if (fecha) reserva.fecha = fecha;
        if (hora) reserva.hora = hora;
        if (personas) reserva.personas = personas;
        if (mensaje !== undefined) reserva.mensaje = mensaje;

        await reserva.save();

        res.json({
            message: "Reserva actualizada exitosamente",
            reserva: {
                id: reserva._id.toString(),  // ✅ CONVERTIDO A STRING
                nombreCompleto: reserva.nombreCompleto,
                correo: reserva.correo,
                telefono: reserva.telefono,
                fecha: reserva.fecha,
                hora: reserva.hora,
                personas: reserva.personas,
                mensaje: reserva.mensaje,
                estado: reserva.estado,
                updatedAt: reserva.updatedAt
            }
        });
    } catch (error) {
        console.error("❌ Error al actualizar reserva:", error);
        res.status(500).json({ 
            message: "Error al actualizar la reserva",
            error: error.message 
        });
    }
};

export const eliminarReserva = async (req, res) => {
    try {
        const { id } = req.params;
        
        const reserva = await Reserva.findOneAndDelete({ 
            _id: id, 
            userId: req.user.id
        });

        if (!reserva) {
            return res.status(404).json({ 
                message: "Reserva no encontrada" 
            });
        }

        res.json({
            message: "Reserva eliminada exitosamente",
            id: reserva._id.toString()  // ✅ CONVERTIDO A STRING
        });
    } catch (error) {
        console.error("❌ Error al eliminar reserva:", error);
        res.status(500).json({ 
            message: "Error al eliminar la reserva",
            error: error.message 
        });
    }
};