import jwt from "jsonwebtoken";
import dotenv from "dotenv"

dotenv.config()

export const generateJWT = async (payload) => {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new Error("Falta configurar JWT_SECRET en las variables de entorno");
    }

    try {
        const token = jwt.sign(payload, secret, {
            expiresIn: "15d",
        });
        return token;
    } catch (error) {
        console.error("Error al generar el JWT:", error);
        throw new Error("No se pudo generar el token");
    }
};

