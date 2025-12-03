# Sabores del Pacífico - Backend

Backend de la aplicación móvil desarrollado con Node.js, Express y MongoDB para gestión de autenticación y datos de usuarios.

---

## Tabla de Contenidos

- Requisitos Previos
- Instalación
- Configuración
- Ejecución
- Estructura del Proyecto
- API Endpoints
- Tecnologías Utilizadas
- Variables de Entorno

---

## Requisitos Previos para la app Android

- Node.js (versión 18 o superior)
- npm o yarn
- MongoDB Atlas account o instancia local de MongoDB

---

## Instalación

Instalar las dependencias del proyecto:

```bash
npm install
```

---

## Configuración

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=8080
MONGO_URI=string_de_conexion_mongodb_JWT_SECRET=tu_secreto_jwt
```

**Nota:** Reemplaza `string_de_conexion_mongodb` con tu connection string de MongoDB Atlas.

---

## Ejecución

**Modo Desarrollo** con nodemon para reinicio automático:

```bash
npm run dev
```

**Modo Producción:**

```bash
npm start
```

El servidor estará disponible en `http://localhost:8080`

---

## Estructura del Proyecto

```
├── config/
│   └── db.js                  # Conexión a MongoDB
├── controllers/
│   ├── userController.js      # Lógica de autenticación
│   ├── reservaController.js   # Lógica de reservas
│   └── sugerenciaController.js # Lógica de sugerencias
├── middleware/
│   └── authMiddleware.js      # Protección de rutas JWT
├── models/
│   ├── User.js                # Modelo de usuario
│   ├── Reserva.js             # Modelo de reserva
│   └── Sugerencia.js          # Modelo de sugerencia
├── routes/
│   ├── authRoutes.js          # Rutas de autenticación
│   ├── reservaRoutes.js       # Rutas de reservas
│   └── sugerenciaRoutes.js    # Rutas de sugerencias
├── .env                       # Variables de entorno
├── .gitignore                 # Archivos ignorados
├── package.json               # Dependencias
└── server.js                  # Punto de entrada
```

---

## API Endpoints

### Autenticación

**Registro de usuario:**
```
POST /api/auth/register
Body: { name, rut, email, password }
```

**Inicio de sesión:**
```
POST /api/auth/login
Body: { email, password }
```

**Obtener perfil:**
```
GET /api/auth/profile
Headers: { Authorization: Bearer <token> }
```

### Reservas

**Listar reservas del usuario:**
```
GET /api/reservas
Headers: { Authorization: Bearer <token> }
```

**Crear reserva:**
```
POST /api/reservas
Headers: { Authorization: Bearer <token> }
Body: { fecha, hora, personas, mensaje }
```

**Actualizar reserva:**
```
PUT /api/reservas/:id
Headers: { Authorization: Bearer <token> }
Body: { fecha, hora, personas, mensaje }
```

**Eliminar reserva:**
```
DELETE /api/reservas/:id
Headers: { Authorization: Bearer <token> }
```

### Sugerencias

**Listar sugerencias del usuario:**
```
GET /api/sugerencias
Headers: { Authorization: Bearer <token> }
```

**Crear sugerencia:**
```
POST /api/sugerencias
Headers: { Authorization: Bearer <token> }
Body: { descripcion, fotoPlatillo }
```

---

## Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación con tokens
- **bcryptjs** - Hash de contraseñas
- **cors** - Manejo de CORS
- **dotenv** - Variables de entorno

---

## Variables de Entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| PORT | Puerto del servidor | 8080 |
| MONGO_URI | Connection string de MongoDB | mongodb+srv://user:pass@cluster.mongodb.net/db |
| JWT_SECRET | Clave secreta para JWT | mi_clave_secreta_segura |

---

## Notas Adicionales

- El password se hashea automáticamente con bcrypt antes de guardarse
- Los tokens JWT expiran en 30 días
- Todas las rutas excepto `/api/auth/register` y `/api/auth/login` requieren autenticación
- Las imágenes se almacenan en formato Base64 en MongoDB

---
*¡Gracias!*
