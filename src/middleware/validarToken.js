import jwt from 'jsonwebtoken';
import { Usuario } from '../models/user.model.js';

/**
 * =============================================================================
 * MIDDLEWARE: verificarToken
 * =============================================================================
 * Este middleware protege las rutas privadas de tu aplicación.
 * Funciona como un "portero" o "filtro de seguridad":
 * 1. Revisa que el cliente haya enviado un token JWT válido.
 * 2. Si el token es correcto, busca los datos del usuario y le permite pasar (next()).
 * 3. Si no tiene token o es inválido, rechaza la petición inmediatamente.
 *
 * Parámetros que recibe Express automáticamente:
 * @param {Object} req - Objeto de la petición (Request). Contiene headers, body, params, etc.
 * @param {Object} res - Objeto de respuesta (Response). Sirve para enviar respuestas JSON y códigos HTTP.
 * @param {Function} next - Función que cede el control al siguiente middleware o controlador.
 */
export const verificarToken = async (req, res, next) => {

    // =========================================================================
    // PASO 1: Obtener el encabezado 'authorization' de la petición
    // =========================================================================
    // Cuando el frontend (React, Vue, Postman) hace una petición protegida, envía:
    // Header -> Authorization: Bearer <token_aqui>
    const authHeader = req.headers.authorization;

    // =========================================================================
    // PASO 2: Validar la presencia y el formato del encabezado
    // =========================================================================
    // Comprobamos dos cosas:
    // 1. Que authHeader exista (que no sea undefined ni vacío).
    // 2. Que comience obligatoriamente con la palabra "Bearer " (estándar en la industria).
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Acceso denegado: No se proporcionó el token requerido o el formato es incorrecto (debe ser: Bearer <token>)'
        });
    }
    
    // =========================================================================
    // PASO 3: Extraer únicamente el token (eliminando la palabra "Bearer ")
    // =========================================================================
    // La cadena original es: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6..."
    // authHeader.split(' ') divide el texto en un arreglo usando el espacio:
    //   posicion [0] -> "Bearer"
    //   posicion [1] -> "eyJhbGciOiJIUzI1NiIsInR5cCI6..." (el token limpio)
    const token = authHeader.split(' ')[1];

    try {
        // =====================================================================
        // PASO 4: Obtener la clave secreta del servidor
        // =====================================================================
        // La clave secreta debe estar guardada en tus variables de entorno (.env).
        // Se utiliza para comprobar que el token fue firmado por este servidor y no por un tercero.
        const secretKey = process.env.JWT_SECRET;

        // Validación preventiva: si el programador olvidó configurar JWT_SECRET en el .env,
        // devolvemos un error 500 (error interno del servidor) para avisar del problema.
        if (!secretKey) {
            return res.status(500).json({
                success: false,
                message: 'Error de configuración en el servidor: JWT_SECRET no está definido'
            });
        }

        // =====================================================================
        // PASO 5: Verificar la autenticidad y vigencia del token
        // =====================================================================
        // jwt.verify() realiza 3 comprobaciones automáticas:
        // 1. ¿El token fue firmado con nuestra secretKey?
        // 2. ¿El contenido del token ha sido alterado o manipulado?
        // 3. ¿El token ya expiró según su fecha de vencimiento?
        // Si pasa todas las pruebas, retorna el contenido que guardamos al crearlo (ej: { id: 1 }).
        const decodedToken = jwt.verify(token, secretKey);

        // =====================================================================
        // PASO 6: Buscar al usuario en la base de datos por su ID
        // =====================================================================
        // Usamos el 'id' que venía guardado dentro del token (decodedToken.id).
        // Por seguridad, usamos { attributes: { exclude: ['password'] } } para que
        // la contraseña NO se cargue en memoria ni viaje en la petición.
        const user = await Usuario.findByPk(decodedToken.id, {
            attributes: { exclude: ['password'] }
        });

        // Verificamos si el usuario aún existe en la base de datos.
        // (Un usuario pudo haber sido borrado de la BD aunque su token siga vigente).
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'El usuario asociado a este token ya no existe en el sistema'
            });
        }

        // =====================================================================
        // PASO 7: Guardar el usuario en 'req.user' y dar paso a la ruta
        // =====================================================================
        // Inyectamos la información del usuario autenticado directamente en 'req'.
        // De esta manera, el controlador final (por ejemplo: verPerfil, crearReporte, etc.)
        // podrá acceder a 'req.user' para saber exactamente quién está realizando la acción.
        req.user = user;

        // next() le indica a Express: "La verificación fue exitosa, avanza al siguiente paso/controlador".
        next();

    } catch (error) {
        // =====================================================================
        // PASO 8: Capturar cualquier error de verificación
        // =====================================================================
        // Si el token es inválido, fue falsificado o expiró, jwt.verify lanza un error.
        // Aquí lo atrapamos y devolvemos 401 (No autorizado) para proteger la ruta.
        return res.status(401).json({
            success: false,
            message: 'Token inválido o expirado'
        });
    }
};