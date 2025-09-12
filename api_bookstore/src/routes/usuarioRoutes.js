import {Router} from "express";
import{
    criarUsuario,
    login,
    updateUsuario,
} from "../controllers/usuarioController.js";

const router = Router();

router.post("/", criarUsuario)
router.post("/login", login)

export default router; 