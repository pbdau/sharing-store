import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import download from 'downloadjs';
import { useState } from 'react';
import './createPage.css';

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
  const waitForBackgroundLoad = (element) => {
    return new Promise((resolve) => {
      const style = window.getComputedStyle(element);
      const backgroundImage = style.getPropertyValue('background-image');

      // Extraction de l'URL à partir de la propriété 'url("...")'
      const match = backgroundImage.match(/url\(['"]?([^'"]*)['"]?\)/);
      if (!match || !match[1]) {
        return resolve(); // Aucune image de fond, on continue
      }
      const imageUrl = match[1];

      const img = new Image();
      img.onload = resolve;
      img.onerror = resolve; // On résout même en cas d'erreur pour ne pas bloquer
      img.crossOrigin = 'anonymous'; // Tente de résoudre les problèmes CORS
      img.src = imageUrl;

      // Si l'image est déjà en cache, on résout immédiatement
      if (img.complete) {
        resolve();
      }
    });
  };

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
    const previewElement = createPreviewElement(newData);

    // Applique des styles pour afficher cet aperçu au centre de l’écran
    previewElement.style.position = 'fixed';
    previewElement.style.top = '50%';
    previewElement.style.left = '50%';
    previewElement.style.transform = 'translate(-50%, -50%)';
    previewElement.style.zIndex = '9999';
    previewElement.style.background = '#fff';
    previewElement.style.border = '1px solid #ccc';
    previewElement.style.boxShadow = '0 0 10px rgba(0,0,0,0.2)';
    previewElement.style.opacity = '1';
    previewElement.style.pointerEvents = 'none'; // Désactive les interactions

    // Ajoute l’aperçu au DOM
    document.body.appendChild(previewElement);

    // Crée et affiche un message de chargement en haut de la page
    const message = document.createElement('div');
    message.innerText = 'Préparation de l’image...';
    Object.assign(message.style, {
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: '#000',
      color: '#fff',
      padding: '8px 16px',
      borderRadius: '5px',
      zIndex: '10000',
    });
    document.body.appendChild(message);

    // Attend 2 secondes (simule un chargement)
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // *****************************************************************
    // ⬇️ CORRECTION ICI : ATTENDRE LE CHARGEMENT DE L'IMAGE ⬇️
    // *****************************************************************

    // Trouver l'élément à l'intérieur du previewElement contenant l'image de fond
    // const imageContainer = previewElement.querySelector('.background-image');

    // Attendre que l'image soit chargée (ou échoue)
    // await waitForBackgroundLoad(imageContainer);

    // *****************************************************************
    // ⬆️ FIN DE LA CORRECTION ⬆️
    // *****************************************************************

    try {
      // Capture l’aperçu en image avec html2canvas
      const canvas = await html2canvas(previewElement, {
        backgroundColor: '#ffffff',
        useCORS: true, // Autorise les images cross-origin
        scale: 2, // Résolution de l’image capturée
      });
      const dataUrl = canvas.toDataURL('image/png'); // Convertit en data URL PNG

      // Ouvre une nouvelle fenêtre pour afficher l’image générée (test)
      const imgWindow = window.open('');
      imgWindow.document.write(`<img src="${dataUrl}" style="width:100%">`);

      // Déclenche le téléchargement de l’image sur l’ordinateur
      download(dataUrl, `${newData.name}-story.png`);
    } catch (err) {
      console.error('Erreur html2canvas:', err);
    }

    // Retire l’aperçu et le message du DOM
    document.body.removeChild(previewElement);
    document.body.removeChild(message);

    // Envoie les données à l’API backend
    const success = await sendToApi(newData);
    if (success) {
      navigate('/'); // Redirige vers la page d’accueil si succès
    }
  }

  // Envoie les données au serveur via POST
  async function sendToApi(data) {
    try {
      const res = await fetch('http://localhost:5000/api/sharings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data), // Convertit en JSON
      });

      if (!res.ok) throw new Error("Échec de l'envoi vers l'API");

      return res.json(); // Retourne la réponse JSON du serveur
    } catch (error) {
      console.error('Erreur API:', error.message);
    }
  }

  // Crée un élément HTML qui sert de prévisualisation avec les données reçues
  // function createPreviewElement(data) {
  //   const container = document.createElement('div');

  //   // Style de base du conteneur
  //   container.style.width = '360px';
  //   container.style.height = '640px';
  //   container.style.padding = '12px';
  //   container.style.boxSizing = 'border-box';
  //   container.style.background = '#fff';
  //   container.style.fontFamily = 'Arial, sans-serif';
  //   container.style.display = 'flex';
  //   container.style.flexDirection = 'column';
  //   container.style.justifyContent = 'flex-start';

  //   // Contenu HTML avec les données (image, texte, nom)
  //   container.innerHTML = `
  //     <section class="sharing-block">
  //       <p>TENY SOA SAKAFO Alatsinainy 2A</p>
  //       <div class="image-container">
  //         <div class="background-image" style="background-image: url('${data.image}');"></div>
  //         <div class="sentence-overlay">${data.sentence}</div>
  //       </div>
  //       <p class="sharing-text">${data.sharingText}</p>
  //       <p class="sharing-name">${data.name}</p>
  //     </section>
  //   `;

  //   // Ajoute des styles CSS spécifiques pour le rendu
  //   const style = document.createElement('style');
  //   style.textContent = `
  //     .sharing-block {
  //       display: flex;
  //       flex-direction: column;
  //       height: 100%;
  //       padding: 5px;
  //       box-sizing: border-box;
  //     }

  //     .sharing-block > p {
  //       margin: 0 0 5px;
  //       font-size: 0.8rem;
  //       line-height: 1.2;
  //     }

  //     .image-container {
  //       position: relative;
  //       overflow: hidden;
  //       flex-grow: 1;
  //       min-height: 320px;
  //       margin-bottom: 10px;
  //     }

  //     .background-image {
  //       width: 100%;
  //       height: 100%;
  //       background-size: contain;
  //       background-position: center;
  //       background-repeat: no-repeat;
  //       display: block;
  //     }

  //     .sentence-overlay {
  //       position: absolute;
  //       top: 0;
  //       left: 0;
  //       right: 0;
  //       background: rgba(255, 255, 255, 0.75);
  //       color: #111;
  //       font-size: 0.95rem;
  //       font-weight: 500;
  //       padding: 8px 12px;
  //       max-height: 2.8em;
  //       overflow: hidden;
  //     }

  //     .sharing-text {
  //       display: -webkit-box;
  //       -webkit-line-clamp: 3;
  //       -webkit-box-orient: vertical;
  //       overflow: hidden;
  //       font-size: 0.7rem;
  //     }

  //     .sharing-text,
  //     .sharing-name {
  //       flex-shrink: 0;
  //     }

  //     .sharing-name {
  //       font-weight: bold;
  //       font-size: 0.85rem;
  //     }
  //   `;
  //   container.appendChild(style);

  //   return container; // Retourne l’élément prêt à être affiché
  // }

  // Ajoutez ces données de structure à la fonction pour un rendu complet
  function createPreviewElement(data) {
    // Les données supplémentaires (simulées) pour le rendu complet
    // NOTE : Si vous ajoutez ces champs au formulaire, utilisez-les ici
    const date = '30-09-2025';
    const ref = 'Lc 6, 1-15';
    const day = 'Alatsinainy 2A';

    const container = document.createElement('div');

    // Style de base du conteneur (pour la capture)
    container.style.width = '360px';
    container.style.height = '640px';
    container.style.boxSizing = 'border-box';
    container.style.background = '#fff';
    container.style.fontFamily = 'Inter, Roboto, Arial, sans-serif'; // Assure la police moderne

    // Contenu HTML de la carte (Basé sur votre structure initiale)
    container.innerHTML = `
      <section class="sharing-block">
        <p class="sharing-title">TENY SOA SAKAFO</p>
        <div class="sharing-infos">
          <span class="sharing-day">${day}</span>
          <span class="sharing-date">${date}</span>
          <span class="sharing-ref">(${ref})</span>
        </div>
        <p class="sharing-sentence">"${data.sentence}"</p>
        <div class="image-container">

          <img
            class="preview-img"
            src="${data.image}"
            alt="Image de partage"
            crossorigin="anonymous"
            style="width: 100%; height: 100%;"
          />
          </div>
        <span class="sharing-text">${data.sharingText}</span>
        <span class="sharing-name">${data.name}</span>
      </section>
    `;

    // Ajoute TOUT VOTRE STYLE CSS pour garantir la fidélité du rendu
    const style = document.createElement('style');
    style.textContent = `
      /* =================================================================
         1. CONTENEUR GLOBAL : .sharing-block (Moderne + Dimensions Fixes)
         ================================================================ */
      .sharing-block {
        height: 640px;
        width: 360px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 10px;
        background-color: #ffffff;
        border: none;
        border-radius: 15px;
        font-family: 'Inter', 'Roboto', 'Helvetica Neue', sans-serif;
        box-sizing: border-box; /* IMPORTANT pour inclure le padding dans la hauteur/largeur */
      }

      /* =================================================================
         2. TYPOGRAPHIE ET INFOS (Moderne + Palette Vert/Jaune)
         ================================================================ */

      .sharing-title {
        text-align: left;
        padding: 0 5px;
        font-weight: 700;
        font-size: 1.2rem;
        line-height: 1.2;
        margin-bottom: 5px;
        color: #4caf50;
      }
      /* Ciblage du span dans le titre (accentuation) */
      .sharing-title span {
          color: #ffc107; /* Jaune Accentué */
          font-size: 1rem;
          font-weight: 600;
          display: block;
          margin-top: 2px;
      }

      .sharing-infos {
        font-size: 0.75rem;
        padding: 0 5px;
        margin-bottom: 10px;
        color: #8bc34a;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
      }
      .sharing-day {
        background-color: #fffde7;
        color: #ffc107;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: 20px;
        border: 1px solid #ffc107;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
      .sharing-ref {
        background-color: #e8f5e9;
        color: #4caf50;
        font-weight: 500;
        padding: 4px 10px;
        border-radius: 20px;
        border: 1px solid #4caf50;
      }
      .sharing-date {
        color: #666666;
        font-weight: 400;
        opacity: 0.9;
      }

      .sharing-sentence {
        font-size: 0.8rem;
        padding: 7px 12px;
        margin: 7px 0;
        line-height: 1.5;
        text-align: justify;
        font-weight: 500;
        color: #333333;
        background-color: #e8f5e9;
        border-left: 5px solid #4caf50;
        border-radius: 4px;
      }

      /* =================================================================
         3. IMAGE (Hauteur Fixe + Style Moderne)
         ================================================================ */

.image-container {
    height: 300px; /* Le conteneur définit la hauteur */
    flex-shrink: 0;
    border: none;
    border-radius: 12px;
    overflow: hidden;
    margin: 8px 0;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
      .background-image {
        width: 100%;
        height: 100%;
        background-size: cover; /* C'est votre "object-fit: cover" */
        background-position: center;
        background-repeat: no-repeat;
        /* IMPORTANT : Permet à html2canvas de charger l'image distante */
        /* cross-origin est défini dans le HTML mais le style doit le prendre en compte */
      }

      .preview-img {
    /* width: 100%; <- Déjà défini inline (ou peut être laissé ici) */
    /* height: 100%; <- Déjà défini inline (ou peut être laissé ici) */
    object-fit: cover; /* C'est votre "cover" désiré */
}

      /* =================================================================
         4. TEXTE DE PARTAGE ET NOM
         ================================================================ */

      .sharing-text {
        height: 215px;
        font-size: 0.8rem;
        padding-top: 5px;
        text-align: justify;
        line-height: 1.3;
        color: #4a4a4a;
        background-color: transparent;
        border: none;
        display: block;
        border-top: 1px dashed #e0e0e0;
        flex-shrink: 0; /* Assure qu'il garde sa hauteur dans le flex-container */
      }

      .sharing-name {
        text-align: right;
        font-size: 0.8rem;
        color: #4caf50;
        font-style: normal;
        font-weight: 600;
        margin-top: 5px;
        padding-top: 5px;
        border-top: 1px dashed #e0e0e0;
        display: block;
        flex-shrink: 0;
      }
    `;
    container.appendChild(style);

    return container;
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
