import Sugerencia from "../models/Sugerencia.js";
import User from "../models/User.js";

export const crearSugerencia = async (req, res) => {
    try {
        const { descripcion, fotoPlatillo } = req.body;

        // Validar campos requeridos
        if (!descripcion) {
            return res.status(400).json({ 
                message: "La descripción es obligatoria" 
            });
        }

        // Obtener datos del usuario del token
        const usuario = await User.findById(req.user.id);
        
        if (!usuario) {
            return res.status(404).json({ 
                message: "Usuario no encontrado" 
            });
        }

        // Crear sugerencia
        const nuevaSugerencia = new Sugerencia({
            descripcion,
            fotoPlatillo: fotoPlatillo || "",
            nombreUsuario: usuario.name,
            correoUsuario: usuario.email,
            userId: usuario._id,
            estado: "RECIBIDA"
        });

        await nuevaSugerencia.save();

        res.status(201).json({
            message: "Sugerencia enviada exitosamente",
            sugerencia: {
                id: nuevaSugerencia._id.toString(),
                descripcion: nuevaSugerencia.descripcion,
                nombreUsuario: nuevaSugerencia.nombreUsuario,
                estado: nuevaSugerencia.estado,
                createdAt: nuevaSugerencia.createdAt
            }
        });
    } catch (error) {
        console.error("❌ Error al crear sugerencia:", error);
        res.status(500).json({ 
            message: "Error al enviar la sugerencia",
            error: error.message 
        });
    }
};

// ✅ NUEVO: Obtener sugerencias del usuario
export const obtenerSugerencias = async (req, res) => {
    try {
        const sugerencias = await Sugerencia.find({ userId: req.user.id })
            .sort({ createdAt: -1 });

        res.json({
            message: "Sugerencias obtenidas exitosamente",
            count: sugerencias.length,
            sugerencias: sugerencias.map(s => ({
                id: s._id.toString(),
                descripcion: s.descripcion,
                fotoPlatillo: s.fotoPlatillo,
                nombreUsuario: s.nombreUsuario,
                correoUsuario: s.correoUsuario,
                estado: s.estado,
                createdAt: s.createdAt,
                updatedAt: s.updatedAt
            }))
        });
    } catch (error) {
        console.error("❌ Error al obtener sugerencias:", error);
        res.status(500).json({ 
            message: "Error al obtener las sugerencias",
            error: error.message 
        });
    }
};

// ✅ NUEVO: Obtener una sugerencia por ID
export const obtenerSugerenciaPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const sugerencia = await Sugerencia.findOne({ 
            _id: id, 
            userId: req.user.id 
        });

        if (!sugerencia) {
            return res.status(404).json({ 
                message: "Sugerencia no encontrada" 
            });
        }

        res.json({
            message: "Sugerencia obtenida exitosamente",
            sugerencia: {
                id: sugerencia._id.toString(),
                descripcion: sugerencia.descripcion,
                fotoPlatillo: sugerencia.fotoPlatillo,
                nombreUsuario: sugerencia.nombreUsuario,
                correoUsuario: sugerencia.correoUsuario,
                estado: sugerencia.estado,
                createdAt: sugerencia.createdAt,
                updatedAt: sugerencia.updatedAt
            }
        });
    } catch (error) {
        console.error("❌ Error al obtener sugerencia:", error);
        res.status(500).json({ 
            message: "Error al obtener la sugerencia",
            error: error.message 
        });
    }
};