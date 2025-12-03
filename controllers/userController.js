import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Generar JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "30d"
    });
};

// ✅ Registrar usuario
export const registerUser = async (req, res) => {
    try {
        const { name, rut, email, password } = req.body;

        // Validar campos
        if (!name || !rut || !email || !password) {
            return res.status(400).json({ 
                message: "Todos los campos son obligatorios" 
            });
        }

        // Verificar si el email ya existe
        const emailExists = await User.findOne({ email });
        if (emailExists) {
            return res.status(400).json({ 
                message: "El correo ya está registrado" 
            });
        }

        // Verificar si el RUT ya existe
        const rutExists = await User.findOne({ rut });
        if (rutExists) {
            return res.status(400).json({ 
                message: "El RUT ya está registrado" 
            });
        }

        // Crear usuario
        const user = await User.create({
            name,
            rut,
            email,
            password
        });

        // Generar token
        const token = generateToken(user._id);

        res.status(201).json({
            message: "Usuario registrado exitosamente",
            user: {
                id: user._id,
                name: user.name,
                rut: user.rut,
                email: user.email,
                role: user.role
            },
            token
        });
    } catch (error) {
        console.error("Error en register:", error);
        res.status(500).json({ 
            message: "Error al registrar usuario",
            error: error.message 
        });
    }
};

// ✅ Login de usuario
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validar campos
        if (!email || !password) {
            return res.status(400).json({ 
                message: "Email y contraseña son obligatorios" 
            });
        }

        // Buscar usuario
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            const token = generateToken(user._id);

            res.json({
                message: "Login exitoso",
                user: {
                    id: user._id,
                    name: user.name,
                    rut: user.rut,
                    email: user.email,
                    role: user.role
                },
                token
            });
        } else {
            res.status(401).json({ 
                message: "Credenciales inválidas" 
            });
        }
    } catch (error) {
        console.error("Error en login:", error);
        res.status(500).json({ 
            message: "Error al iniciar sesión",
            error: error.message 
        });
    }
};

// ✅ NUEVO: Obtener perfil del usuario
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        
        if (!user) {
            return res.status(404).json({ 
                message: "Usuario no encontrado" 
            });
        }

        res.json({
            message: "Perfil obtenido exitosamente",
            user: {
                id: user._id,
                name: user.name,
                rut: user.rut,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error("Error en getProfile:", error);
        res.status(500).json({ 
            message: "Error al obtener perfil",
            error: error.message 
        });
    }
};