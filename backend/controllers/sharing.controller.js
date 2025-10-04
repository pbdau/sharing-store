import Sharing from '../models/sharing.model.js';
import mongoose from 'mongoose';
import cloudinary from '../config/cloudinary.js';
import fs from 'fs';

// Configuration de Cloudinary avec les variables d'environnement (.env)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, // Nom de ton compte Cloudinary
  api_key: process.env.CLOUDINARY_API_KEY, // Clé API
  api_secret: process.env.CLOUDINARY_API_SECRET, // Secret API
});

// "upload.single('image')" signifie qu’on attend un seul fichier sous le nom "image"

export const getSharings = async (req, res) => {
  try {
    const sharings = await Sharing.find({});
    res.status(200).json({ success: true, data: sharings });
  } catch (error) {
    console.log('error in fetching sharings: ', error.message);
    res.status(500).json({ succes: false, message: 'Server Error' });
  }
};

export const getSharing = async (req, res) => {
  try {
    const sharing = await Sharing.findById(req.params.id);
    if (!sharing) {
      res.status(404).json({ succes: false, message: 'Sharing not found' });
    }
    res.status(200).json({ success: true, data: sharing });
  } catch (error) {
    console.log('error in fetching sharing: ', error.message);
    res.status(500).json({ succes: false, message: 'Server Error' });
  }
};

// export const createSharing = async (req, res) => {
//   const sharing = req.body; // user will send this data

//   // ✅ Si un fichier image a été uploadé via Multer
//   if (req.file) {
//     const result = await cloudinary.uploader.upload(req.file.path, {
//       folder: 'sharings',
//     });
//     imageUrl = result.secure_url; // Remplace l'URL envoyée par celle de Cloudinary

//     // Supprime le fichier temporaire sur le serveur
//     fs.unlinkSync(req.file.path);
//   }

//   if (
//     !sharing.name ||
//     !sharing.sentence ||
//     !sharing.sharingText ||
//     !sharing.image
//   ) {
//     return res
//       .status(400)
//       .json({ succes: false, message: 'Please provide all fields' });
//   }

//   const newSharing = new Sharing(sharing);
//   try {
//     await newSharing.save();
//     res.status(200).json({ succes: true, data: newSharing });
//   } catch (error) {
//     console.error('Error in Create product:', error.message);
//     res.status(400).json({ success: false, message: 'Server Error' });
//   }
// };

export const createSharing = async (req, res) => {
  try {
    let imageUrl = req.body.image; // Si image envoyée en simple URL (texte)

    // Si un fichier image a été uploadé depuis un formulaire
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'sharings', // Dossier sur Cloudinary
      });
      imageUrl = result.secure_url; // URL finale de Cloudinary
      fs.unlinkSync(req.file.path); // Supprime le fichier temporaire local
    }

    // Vérifie les champs obligatoires
    if (!req.body.name || !req.body.sentence || !req.body.sharingText) {
      return res
        .status(400)
        .json({ success: false, message: 'Please provide all fields' });
    }

    // Enregistre en base MongoDB
    const newSharing = await Sharing.create({
      name: req.body.name,
      sentence: req.body.sentence,
      sharingText: req.body.sharingText,
      image: imageUrl,
    });

    res.status(200).json({ success: true, data: newSharing });
  } catch (error) {
    console.error('Error in Create Sharing:', error.message);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

export const updateSharing = async (req, res) => {
  const { id } = req.params;
  const sharing = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ success: false, message: 'Invalide Sharing Id' });
  }

  try {
    const updateSharing = await Sharing.findByIdAndUpdate(id, sharing, {
      new: true,
    });
    res.status(200).json({ success: true, data: updateSharing });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

export const deleteSharing = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ success: false, message: 'Invalide Sharing Id' });
  }

  try {
    await Sharing.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: 'Sharing deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
