import express from 'express';
import {
  createSharing,
  deleteSharing,
  getSharing,
  getSharings,
  updateSharing,
} from '../controllers/sharing.controller.js';

import upload from '../config/multer.js'; // Middleware pour gérer les fichiers

const router = express.Router();

router.get('/', getSharings);
router.get('/:id', getSharing);
router.post('/', upload.single('image'), createSharing); // Créer un sharing (avec ou sans image uploadée)
router.put('/:id', updateSharing);
router.delete('/:id', deleteSharing);

export default router;
