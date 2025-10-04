// backend/config/multer.js

import multer from 'multer';
import path from 'path';

// Stockage temporaire des fichiers uploadés dans le dossier "uploads/"
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    // Nom du fichier : timestamp + extension d’origine
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// Middleware Multer à utiliser dans les routes
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

export default upload;
