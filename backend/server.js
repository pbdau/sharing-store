import express, { text } from 'express';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import cors from 'cors';

import sharingRoutes from './routes/sharing.route.js';

// dotenv permet de charger les variables d'environnement depuis un fichier .env
// Exemple : si on a MONGO_URI=... dans le fichier .env,
// on peut ensuite y accéder dans le code avec process.env.MONGO_URI
// Cela permet de ne pas écrire des infos sensibles (comme une URL de base de données ou une clé API) directement dans le code
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors()); // ! à changer en production !

app.use(express.json({ limit: '15mb' })); // aloow us to accept JSON data in the req.body
app.use(express.urlencoded({ limit: '15mb', extended: true }));

app.use('/api/sharings', sharingRoutes); // accès à toutes les routes

app.listen(PORT, () => {
  connectDB();
  console.log('Server started at http://localhost:' + PORT + '...');
});
