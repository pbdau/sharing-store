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
router.post('/', (req, res, next) => {
  upload.single('image')(req, res, function (err) {
    if (err) {
      // Cas où le fichier est trop gros
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          message: 'Image trop volumineuse (max 15 Mo)',
        });
      }
      // Autres erreurs Multer
      return res.status(500).json({
        success: false,
        message: 'Erreur lors de l’upload',
        error: err,
      });
    }

    // Tout va bien → on appelle le contrôleur
    createSharing(req, res, next);
  });
});
router.put('/:id', updateSharing);
router.delete('/:id', deleteSharing);

export default router;
