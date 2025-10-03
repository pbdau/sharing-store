import { useNavigate } from 'react-router-dom';
import download from 'downloadjs';
import { useState } from 'react';
import './createPage.css';

// prototype branch

export default function CreatePage() {
  const navigate = useNavigate();
  const [imageDataUrl, setImageDataUrl] = useState('');

  // Gère le chargement d’une image locale via un input type file (non utilisé ici)
  function handleImageUpload(event) {
    const file = event.target.files[0]; // Récupère le fichier sélectionné
    if (file) {
      const reader = new FileReader(); // Crée un lecteur de fichier
      reader.onloadend = () => {
        setImageDataUrl(reader.result); // Sauvegarde la data URL de l’image
      };
      reader.readAsDataURL(file); // Lit le fichier en data URL
    }
  }

  // Fonction d'aide pour attendre le chargement de l'image de fond

  // Fonction déclenchée lors de la soumission du formulaire
  async function handleAddSharing(event) {
    event.preventDefault(); // Empêche le rechargement de la page

    const formData = new FormData(event.target); // Récupère les données du formulaire

    // Récupère chaque champ du formulaire
    const imageUrl = formData.get('imageUrl');
    const newData = {
      name: formData.get('name'),
      sentence: formData.get('sentence'),
      sharingText: formData.get('sharingText'),
      image: imageUrl, // On utilise directement l’URL de l’image
    };

    // Crée un aperçu (preview) de la carte à partir des données

    // Applique des styles pour afficher cet aperçu au centre de l’écran

    // Ajoute l’aperçu au DOM

    // Crée et affiche un message de chargement en haut de la page

    // Attend 2 secondes (simule un chargement)

    // Ajoutez ces données de structure à la fonction pour un rendu complet
  }
  // JSX du formulaire affiché à l’écran
  return (
    <section className="createpage-container">
      <h1>Create new Sharing "BRANCH_1"</h1>
      <section className="new-sharing-container">
        <form onSubmit={handleAddSharing}>
          <label htmlFor="nameId">Anarana:</label>
          <input type="text" id="nameId" name="name" placeholder="P. Edmond" />

          <label htmlFor="sentenceId">Fehezanteny nanamarika: </label>
          <input
            type="text"
            id="sentenceId"
            name="sentence"
            placeholder="Izaho no mofon'ny fiainana"
          />

          <label htmlFor="sharingTextId">Fampizarana:</label>
          <input
            type="text"
            id="sharingTextId"
            name="sharingText"
            placeholder="..."
          />

          {/* Champ pour saisir une URL d’image (champ text, pas file) */}
          <label htmlFor="imageUrlId">URL de l’image :</label>
          <input
            type="text"
            id="imageUrlId"
            name="imageUrl"
            placeholder="https://exemple.com/monimage.jpg"
          />

          <button type="submit">Add Sharing</button>
        </form>
      </section>
    </section>
  );
}

{
  /* <div
  class="background-image"
  style="background-image: url('${data.image}');"
></div>; */
}
