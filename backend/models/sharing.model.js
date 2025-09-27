import mongoose from 'mongoose';

// partage TSS {chapitre, versets, jour liturgique, date, texte de l'evangile, partage personnel, image, l'auteur}
const sharingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    sentence: {
      type: String,
      required: true,
    },
    sharingText: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      require: true,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

const Sharing = mongoose.model('Sharing', sharingSchema);

export default Sharing;
