import { useNavigate } from 'react-router-dom';
import download from 'downloadjs';
import { useState } from 'react';
import './createPage.css';

// prototype branch

export default function CreatePage() {
  const navigate = useNavigate();
  const [imageDataUrl, setImageDataUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Gère le chargement d’une image locale via un input type file (non utilisé ici)
  // function handleImageUpload(event) {
  //   const file = event.target.files[0]; // Récupère le fichier sélectionné
  //   if (file) {
  //     const reader = new FileReader(); // Crée un lecteur de fichier
  //     reader.onloadend = () => {
  //       setImageDataUrl(reader.result); // Sauvegarde la data URL de l’image
  //     };
  //     reader.readAsDataURL(file); // Lit le fichier en data URL
  //   }
  // }

  async function handleAddSharing(event) {
    event.preventDefault(); // Empêche le rechargement de la page
    const file = event.target.image.files[0]; // récupère le fichier

    const formData = new FormData();
    formData.append('name', event.target.name.value);
    formData.append('sentence', event.target.sentence.value);
    formData.append('sharingText', event.target.sharingText.value);
    formData.append('image', file); // fichier uploadé

    try {
      const response = await fetch('http://localhost:5000/api/sharings/', {
        method: 'POST',
        body: formData, // ⚠️ PAS de JSON.stringify
      });

      const result = await response.json();

      if (result.success) {
        alert('Sharing ajouté !');
      } else {
        // Erreur renvoyée par le backend (ex: champs manquants)
        alert('Erreur: ' + result.message);
      }
    } catch (error) {
      // Erreur réseau (serveur éteint, problème connexion...)
      console.error('Erreur réseau:', error);
      alert('Impossible de se connecter au serveur.');
    }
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

          {/* ⚠️ Champ fichier pour upload direct de l'image */}
          <label htmlFor="imageFileId">Image (upload) :</label>
          <input
            type="file"
            id="imageFileId"
            name="image"
            accept="image/*" // limite aux fichiers images
            // required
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
