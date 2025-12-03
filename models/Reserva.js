import mongoose from "mongoose";

const reservaSchema = new mongoose.Schema({
    // El backend obtiene estos datos del usuario autenticado (del token JWT)
    nombreCompleto: { 
        type: String, 
        required: true 
    },
    correo: { 
        type: String, 
        required: true 
    },
    telefono: { 
        type: String, 
        default: "" 
    },
    // Datos de la reserva (vienen del formulario)
    fecha: { 
        type: String, 
        required: true 
    },
    hora: { 
        type: String, 
        required: true 
    },
    personas: { 
        type: Number, 
        required: true,
        min: 1 
    },
    mensaje: { 
        type: String, 
        default: "" 
    },
    estado: { 
        type: String, 
        enum: ["PENDIENTE", "CONFIRMADA", "CANCELADA"],
        default: "CONFIRMADA" 
    },
    // Relación con el usuario
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {
    timestamps: true
});

export default mongoose.model("Reserva", reservaSchema);