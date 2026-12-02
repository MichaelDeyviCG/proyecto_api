
import Sequelize from "sequelize";

const sequelize = new Sequelize("asistencia", "root", "root", {
    host: "localhost",
    port: 3306,
    dialect: "mysql",
    logging: false,
    timezone: "-05:00",
    define: {
        timestamps: false
    }
});

export const conexion = async () => {
    try {
        await sequelize.authenticate();
        console.log("Conexión exitosa");

        await sequelize.sync();
        console.log("Modelos sincronizados");

    } catch (error) {
        console.error("Error al conectar a la base de datos:", error);
        throw error;
    }
};

export default sequelize;
