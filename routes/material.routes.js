import { Router } from 'express';
import { verificarToken, esAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import {
  crearMaterial,
  obtenerMateriales,
} from '../controllers/material.controller.js';

const router = Router();

router.post(
  '/',
  verificarToken,
  esAdmin,
  upload.single('archivo'),
  crearMaterial
);
router.get('/', obtenerMateriales);

export default router;
