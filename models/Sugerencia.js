import mongoose from "mongoose";

const sugerenciaSchema = new mongoose.Schema({
    descripcion: { 
        type: String, 
        required: true 
    },
    fotoPlatillo: { 
        type: String, 
        default: null 
    },
    fotoMetadata: {
        size: Number,
        mimeType: String,
        uploadedAt: Date
    },
    // Datos del usuario
    nombreUsuario: {
        type: String,
        required: true
    },
    correoUsuario: {
        type: String,
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    // Estado de la sugerencia
    estado: {
        type: String,
        enum: ["RECIBIDA", "EN_REVISION", "RESUELTA"],  // ✅ Actualizado
        default: "RECIBIDA"  // ✅ Actualizado
    }
}, {
    timestamps: true
});

export default mongoose.model("Sugerencia", sugerenciaSchema);