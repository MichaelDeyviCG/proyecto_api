import app from "./src/server.js"
import { conexion } from "./src/config/dataabase.js"

await conexion()
const port = process.env.PORT || 3000;

await conexion();


app.listen(port, () => {
    console.log(`El servidor está corriendo en el puerto ${port}`)
})

