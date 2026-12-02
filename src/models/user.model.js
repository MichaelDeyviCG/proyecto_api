import { DataTypes } from "sequelize";
import conexion from "../config/dataabase.js";

export const Usuario = conexion.define("Usuario", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        unique: true,
        autoIncrement: true
    },
    
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        trim: true
    },
    
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        trim: true
    },
    
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        trim: true
    },
    
    
}) 

