import { Router } from "express";
import { citas, dashboard, editarCitas, Home, login, obtenerCitas, obtenerCitasId, register } from "../controllers/userController.js";
import { verificarToken } from "../middleware/validarToken.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/home", verificarToken, Home);


router.post("/dashboard", verificarToken, dashboard);

router.post("/citas", citas);
router.get("/citas", obtenerCitas);
router.get("/citas/:id", obtenerCitasId);
router.put("/citas/:id", editarCitas);


export {
    router
}