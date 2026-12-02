import { DataTypes } from "sequelize";
import  conexion  from "../config/dataabase.js";

export const agendaModel  = conexion.define("AgendarCitas", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        unique: true,
        autoIncrement: true

    },

    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [3, 50],
        }
    },

    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },

    telefono: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    
    hora: {   
        type: DataTypes.DATE,
        allowNull: false,
    },

    descripcion: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [3, 50],
        }
    }

})