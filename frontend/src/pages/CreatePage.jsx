import { useNavigate } from 'react-router-dom';
import { toPng } from 'html-to-image';
import download from 'downloadjs';
import { useRef, useState } from 'react';
import './createPage.css';

export default function CreatePage() {
  const navigate = useNavigate();
  const previewRef = useRef(null); // Pour capturer la carte
  const [imageDataUrl, setImageDataUrl] = useState('');

  function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      // ✅ Quand l’image est chargée, cette fonction est appelée
      reader.onloadend = () => {
        console.log('Image chargée ✅', reader.result); // ✅ Vérifie que le base64 est bien généré
        setImageDataUrl(reader.result); // ✅ On stocke le base64 dans le state
      };
      reader.readAsDataURL(file);
    }
  }

  async function handleAddSharing(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const newData = {
      name: formData.get('name'),
      sentence: formData.get('sentence'),
      sharingText: formData.get('sharingText'),
      image: imageDataUrl, // image en base64 !
    };

    // 1. Générer une carte temporaire invisible dans le DOM
    const previewElement = createPreviewElement(newData);
    document.body.appendChild(previewElement); // ajouter au DOM

    // 🔍 DEBUG: rendre visible temporairement pour voir si l'élément est correct
    previewElement.style.border = '5px solid red'; // encadré rouge
    previewElement.style.opacity = '1'; // visible
    previewElement.style.pointerEvents = 'auto'; // cliquable si besoin
    previewElement.style.zIndex = '9999'; // devant tout

    // 2. Rendre visible mais hors écran
    // previewElement.style.position = 'absolute';
    // previewElement.style.top = '-10000px';
    // previewElement.style.left = '0';
    // previewElement.style.width = '360px';
    // previewElement.style.height = '640px';
    // previewElement.style.pointerEvents = 'none';
    // previewElement.style.overflow = 'hidden';

    // 3. Attendre que le rendu DOM soit prêt
    await new Promise((resolve) => setTimeout(resolve, 300));

    // 2. Capturer et télécharger l’image
    try {
      const img = previewElement.querySelector('img');
      await new Promise((resolve, reject) => {
        if (!img) {
          console.error("Aucune image trouvée dans l'élément");
          reject();
        }

        img.onload = () => {
          console.log("✅ Image dans l'élément temporaire chargée");
          // On attend encore un peu après le onload
          setTimeout(resolve, 500); // 500ms minimum
        };

        img.onerror = () => {
          console.error("Erreur de chargement de l'image");
          reject();
        };

        if (img.complete && img.naturalHeight !== 0) {
          resolve();
        } else {
          img.onload = resolve;
          img.onerror = () => {
            console.error("Erreur de chargement de l'image");
            reject();
          };
        }
      });

      await new Promise((r) => setTimeout(r, 500)); // ✅ délai visuel

      console.log("Contenu de l'élément preview juste avant toPng:");
      console.log(previewElement.outerHTML);

      const dataUrl = await toPng(previewElement, {
        width: 360,
        height: 640,
        quality: 1,
        cacheBust: true,
      });

      console.log('Image PNG générée 🎨', dataUrl);

      // Pour test : afficher l’image dans une popup
      const imgWindow = window.open('');
      imgWindow.document.write(`<img src="${dataUrl}" style="width:100%">`);

      download(dataUrl, `${newData.name}-story.png`);
    } catch (err) {
      console.error('Erreur lors de la génération de l’image :', err);
    }

    // 3. Nettoyer le DOM (supprimer la carte temporaire)
    document.body.removeChild(previewElement);

    // 4. Envoyer vers l’API
    const success = await sendToApi(newData);
    if (success) {
      navigate('/');
    }
  }

  async function sendToApi(data) {
    try {
      const res = await fetch('http://localhost:5000/api/sharings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Échec de l'envoi vers l'API");

      return res.json();
    } catch (error) {
      console.error('Erreur API:', error.message);
    }
  }

  function createPreviewElement(data) {
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '360px';
    container.style.height = '640px';
    container.style.padding = '12px';
    container.style.background = '#ffffff';
    container.style.boxSizing = 'border-box';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.fontFamily = 'Arial, sans-serif';
    container.style.opacity = '0'; // invisible mais visible pour le rendu
    container.style.pointerEvents = 'none';
    container.style.zIndex = '-1';

    container.innerHTML = `
    <p style="font-size: 1rem; margin-bottom: 8px;">TENY SOA SAKAFO Alatsinainy 2A</p>
    <div style="flex-grow: 1; min-height: 320px; position: relative; overflow: hidden; margin-bottom: 10px;">
      <img src="${data.image}" alt="${data.name}" style="width: 100%; height: 100%; object-fit: cover;" />
      <div style="position: absolute; top: 0; left: 0; right: 0; background: rgba(255,255,255,0.75); padding: 8px 12px; font-weight: 500;">
        ${data.sentence}
      </div>
    </div>
    <p style="font-size: 0.8rem; margin: 8px 0;">${data.sharingText}</p>
    <p style="font-size: 0.85rem; font-weight: bold;">${data.name}</p>
  `;

    return container;
  }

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

          <label htmlFor="imageId">Sary:</label>
          <input
            type="file"
            id="imageId"
            name="image"
            accept="image/*"
            onChange={(e) => handleImageUpload(e)}
          />

          <button type="submit">Add Sharing</button>
        </form>
      </section>
    </section>
  );
}
