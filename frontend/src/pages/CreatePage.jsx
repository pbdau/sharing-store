import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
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

  // async function handleAddSharing(event) {
  //   event.preventDefault();

  //   const formData = new FormData(event.target);
  //   const newData = {
  //     name: formData.get('name'),
  //     sentence: formData.get('sentence'),
  //     sharingText: formData.get('sharingText'),
  //     image: imageDataUrl, // image en base64 !
  //   };

  //   // 1. Générer une carte temporaire invisible dans le DOM
  //   const previewElement = createPreviewElement(newData);
  //   document.body.appendChild(previewElement); // ajouter au DOM

  //   // 🔍 DEBUG: rendre visible temporairement pour voir si l'élément est correct
  //   previewElement.style.border = '5px solid red'; // encadré rouge
  //   previewElement.style.opacity = '1'; // visible
  //   previewElement.style.pointerEvents = 'auto'; // cliquable si besoin
  //   previewElement.style.zIndex = '9999'; // devant tout

  //   // 3. Attendre que le rendu DOM soit prêt
  //   await new Promise((resolve) => setTimeout(resolve, 300));

  //   // 2. Capturer et télécharger l’image
  //   try {
  //     const img = previewElement.querySelector('img');
  //     await new Promise((resolve, reject) => {
  //       if (!img) {
  //         console.error("Aucune image trouvée dans l'élément");
  //         reject();
  //       }

  //       img.onload = () => {
  //         console.log("✅ Image dans l'élément temporaire chargée");
  //         // On attend encore un peu après le onload
  //         setTimeout(resolve, 500); // 500ms minimum
  //       };

  //       img.onerror = () => {
  //         console.error("Erreur de chargement de l'image");
  //         reject();
  //       };

  //       if (img.complete && img.naturalHeight !== 0) {
  //         resolve();
  //       } else {
  //         img.onload = resolve;
  //         img.onerror = () => {
  //           console.error("Erreur de chargement de l'image");
  //           reject();
  //         };
  //       }
  //     });

  //     await new Promise((r) => setTimeout(r, 500)); // ✅ délai visuel

  //     console.log("Contenu de l'élément preview juste avant toPng:");
  //     console.log(previewElement.outerHTML);

  //     const dataUrl = await toPng(previewElement, {
  //       width: 360,
  //       height: 640,
  //       quality: 1,
  //       cacheBust: true,
  //     });

  //     console.log('Image PNG générée 🎨', dataUrl);

  //     // Pour test : afficher l’image dans une popup
  //     const imgWindow = window.open('');
  //     imgWindow.document.write(`<img src="${dataUrl}" style="width:100%">`);

  //     download(dataUrl, `${newData.name}-story.png`);
  //   } catch (err) {
  //     console.error('Erreur lors de la génération de l’image :', err);
  //   }

  //   // 3. Nettoyer le DOM (supprimer la carte temporaire)
  //   document.body.removeChild(previewElement);

  //   // 4. Envoyer vers l’API
  //   const success = await sendToApi(newData);
  //   if (success) {
  //     navigate('/');
  //   }
  // }

  // async function handleAddSharing(event) {
  //   event.preventDefault();

  //   const formData = new FormData(event.target);
  //   const newData = {
  //     name: formData.get('name'),
  //     sentence: formData.get('sentence'),
  //     sharingText: formData.get('sharingText'),
  //     image: imageDataUrl,
  //   };

  //   // 1. Créer l'aperçu visible
  //   const previewElement = createPreviewElement(newData);
  //   document.body.appendChild(previewElement);

  //   // 2. Afficher l’aperçu temporaire pendant 2 secondes (UX + rendu assuré)
  //   previewElement.style.position = 'fixed';
  //   previewElement.style.top = '50%';
  //   previewElement.style.left = '50%';
  //   previewElement.style.transform = 'translate(-50%, -50%)';
  //   previewElement.style.zIndex = '9999';
  //   previewElement.style.border = '2px solid #ccc';
  //   previewElement.style.boxShadow = '0 0 12px rgba(0,0,0,0.3)';

  //   await new Promise((r) => setTimeout(r, 2000)); // Attente 2 secondes

  //   try {
  //     const dataUrl = await toPng(previewElement, {
  //       width: 360,
  //       height: 640,
  //       quality: 1,
  //       cacheBust: true,
  //     });

  //     console.log('✅ Image PNG générée', dataUrl);

  //     // (Optionnel) ouvrir la popup de prévisualisation
  //     const imgWindow = window.open('');
  //     imgWindow.document.write(`<img src="${dataUrl}" style="width:100%">`);

  //     download(dataUrl, `${newData.name}-story.png`);
  //   } catch (err) {
  //     console.error('Erreur lors de la génération de l’image :', err);
  //   }

  //   // 3. Nettoyer l’élément du DOM
  //   document.body.removeChild(previewElement);

  //   // 4. Envoi à l’API
  //   const success = await sendToApi(newData);
  //   if (success) {
  //     navigate('/');
  //   }
  // }

  // async function handleAddSharing(event) {
  //   event.preventDefault();

  //   const formData = new FormData(event.target);
  //   const newData = {
  //     name: formData.get('name'),
  //     sentence: formData.get('sentence'),
  //     sharingText: formData.get('sharingText'),
  //     image: imageDataUrl,
  //   };

  //   // 1. Créer l'élément preview visible
  //   const previewElement = createPreviewElement(newData);

  //   // Ajout au DOM
  //   document.body.appendChild(previewElement);

  //   // Styles pour qu’il soit visible et centrée pendant le rendu
  //   previewElement.style.position = 'fixed';
  //   previewElement.style.top = '50%';
  //   previewElement.style.left = '50%';
  //   previewElement.style.transform = 'translate(-50%, -50%)';
  //   previewElement.style.zIndex = '9999';
  //   previewElement.style.background = '#ffffff';
  //   previewElement.style.border = '2px solid rgba(0,0,0,0.2)';
  //   previewElement.style.boxShadow = '0 0 20px rgba(0,0,0,0.2)';
  //   previewElement.style.opacity = '1';
  //   previewElement.style.pointerEvents = 'none';

  //   // 2. Attendre que l’image et styles soient rendus
  //   await new Promise((resolve) => {
  //     // attendre deux cycles d’animation frame + un délai
  //     requestAnimationFrame(() => {
  //       requestAnimationFrame(() => {
  //         setTimeout(resolve, 300);
  //       });
  //     });
  //   });

  //   // 3. Capturer
  //   let dataUrl;
  //   try {
  //     dataUrl = await toPng(previewElement, {
  //       // tu peux omettre width/height ou les garder comme ici
  //       width: previewElement.offsetWidth,
  //       height: previewElement.offsetHeight,
  //       cacheBust: true,
  //     });
  //     console.log('✅ Image PNG générée', dataUrl);

  //     // Afficher pour test
  //     const imgWindow = window.open('');
  //     imgWindow.document.write(`<img src="${dataUrl}" style="width:100%">`);

  //     download(dataUrl, `${newData.name}-story.png`);
  //   } catch (err) {
  //     console.error('Erreur lors de la génération de l’image :', err);
  //   }

  //   // 4. Retirer l’élément
  //   document.body.removeChild(previewElement);

  //   // 5. Envoyer vers l’API
  //   const success = await sendToApi(newData);
  //   if (success) {
  //     navigate('/');
  //   }
  // }

  // async function handleAddSharing(event) {
  //   event.preventDefault();

  //   const formData = new FormData(event.target);
  //   const newData = {
  //     name: formData.get('name'),
  //     sentence: formData.get('sentence'),
  //     sharingText: formData.get('sharingText'),
  //     image: imageDataUrl,
  //   };

  //   // 1. Créer l’aperçu réel
  //   const previewElement = createPreviewElement(newData);

  //   // 2. Style visible à l'écran pour l'utilisateur
  //   previewElement.style.position = 'fixed';
  //   previewElement.style.top = '50%';
  //   previewElement.style.left = '50%';
  //   previewElement.style.transform = 'translate(-50%, -50%)';
  //   previewElement.style.zIndex = '9999';
  //   previewElement.style.background = '#fff';
  //   previewElement.style.border = '1px solid #ccc';
  //   previewElement.style.boxShadow = '0 0 10px rgba(0,0,0,0.2)';
  //   previewElement.style.opacity = '1';
  //   previewElement.style.pointerEvents = 'none';

  //   document.body.appendChild(previewElement);

  //   // 3. Afficher un petit message de chargement
  //   const message = document.createElement('div');
  //   message.innerText = 'Préparation de l’image...';
  //   message.style.position = 'fixed';
  //   message.style.top = '20px';
  //   message.style.left = '50%';
  //   message.style.transform = 'translateX(-50%)';
  //   message.style.background = '#000';
  //   message.style.color = '#fff';
  //   message.style.padding = '8px 16px';
  //   message.style.borderRadius = '5px';
  //   message.style.zIndex = '10000';
  //   document.body.appendChild(message);

  //   // 4. Attendre que tout soit bien rendu à l’écran
  //   await new Promise((resolve) => setTimeout(resolve, 2000)); // 2s

  //   // 5. Capturer l’image
  //   let dataUrl;
  //   try {
  //     dataUrl = await toPng(previewElement, {
  //       cacheBust: true,
  //       backgroundColor: '#fff',
  //     });
  //     console.log('✅ Image PNG générée', dataUrl);

  //     // Pour test
  //     const imgWindow = window.open('');
  //     imgWindow.document.write(`<img src="${dataUrl}" style="width:100%">`);

  //     download(dataUrl, `${newData.name}-story.png`);
  //   } catch (err) {
  //     console.error('Erreur lors de la génération de l’image :', err);
  //   }

  //   // 6. Nettoyage DOM
  //   document.body.removeChild(previewElement);
  //   document.body.removeChild(message);

  //   // 7. Envoyer vers l’API
  //   const success = await sendToApi(newData);
  //   if (success) {
  //     navigate('/');
  //   }
  // }

  async function handleAddSharing(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const newData = {
      name: formData.get('name'),
      sentence: formData.get('sentence'),
      sharingText: formData.get('sharingText'),
      image: imageDataUrl,
    };

    // 1. Créer l’aperçu réel
    const previewElement = createPreviewElement(newData);

    // 2. Style visible à l'écran pour l'utilisateur
    previewElement.style.position = 'fixed';
    previewElement.style.top = '50%';
    previewElement.style.left = '50%';
    previewElement.style.transform = 'translate(-50%, -50%)';
    previewElement.style.zIndex = '9999';
    previewElement.style.background = '#fff';
    previewElement.style.border = '1px solid #ccc';
    previewElement.style.boxShadow = '0 0 10px rgba(0,0,0,0.2)';
    previewElement.style.opacity = '1';
    previewElement.style.pointerEvents = 'none';

    document.body.appendChild(previewElement);

    // 3. Afficher un petit message de chargement
    const message = document.createElement('div');
    message.innerText = 'Préparation de l’image...';
    message.style.position = 'fixed';
    message.style.top = '20px';
    message.style.left = '50%';
    message.style.transform = 'translateX(-50%)';
    message.style.background = '#000';
    message.style.color = '#fff';
    message.style.padding = '8px 16px';
    message.style.borderRadius = '5px';
    message.style.zIndex = '10000';
    document.body.appendChild(message);

    // 4. Attendre que tout soit bien rendu à l’écran
    await new Promise((resolve) => setTimeout(resolve, 2000)); // 2s

    // 5. Capturer l’image
    let dataUrl;
    // try {
    //   dataUrl = await toPng(previewElement, {
    //     cacheBust: true,
    //     backgroundColor: '#fff',
    //   });
    //   console.log('✅ Image PNG générée', dataUrl);

    //   // Pour test
    //   const imgWindow = window.open('');
    //   imgWindow.document.write(`<img src="${dataUrl}" style="width:100%">`);

    //   download(dataUrl, `${newData.name}-story.png`);
    // } catch (err) {
    //   console.error('Erreur lors de la génération de l’image :', err);
    // }

    // ... dans handleAddSharing, après avoir ajouté previewElement au DOM et attendu un peu

    try {
      const canvas = await html2canvas(previewElement, {
        backgroundColor: '#ffffff',
        useCORS: true,
        scale: 2, // optionnel pour meilleure qualité
      });
      const dataUrl = canvas.toDataURL('image/png');
      console.log('✅ Image (html2canvas) générée', dataUrl);

      const imgWindow = window.open('');
      imgWindow.document.write(`<img src="${dataUrl}" style="width:100%">`);

      download(dataUrl, `${newData.name}-story.png`);
    } catch (err) {
      console.error('Erreur html2canvas:', err);
    }

    // 6. Nettoyage DOM
    document.body.removeChild(previewElement);
    document.body.removeChild(message);

    // 7. Envoyer vers l’API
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

  // function createPreviewElement(data) {
  //   const container = document.createElement('div');
  //   container.style.position = 'fixed';
  //   container.style.top = '0';
  //   container.style.left = '0';
  //   container.style.width = '360px';
  //   container.style.height = '640px';
  //   container.style.padding = '12px';
  //   container.style.background = '#ffffff';
  //   container.style.boxSizing = 'border-box';
  //   container.style.display = 'flex';
  //   container.style.flexDirection = 'column';
  //   container.style.fontFamily = 'Arial, sans-serif';
  //   container.style.opacity = '0'; // invisible mais visible pour le rendu
  //   container.style.pointerEvents = 'none';
  //   container.style.zIndex = '-1';

  //   container.innerHTML = `
  //   <p style="font-size: 1rem; margin-bottom: 8px;">TENY SOA SAKAFO Alatsinainy 2A</p>
  //   <div style="flex-grow: 1; min-height: 320px; position: relative; overflow: hidden; margin-bottom: 10px;">
  //     <img src="${data.image}" alt="${data.name}" style="width: 100%; height: 100%; object-fit: fill;" />
  //     <div style="position: absolute; top: 0; left: 0; right: 0; background: rgba(255,255,255,0.75); padding: 8px 12px; font-weight: 500;">
  //       ${data.sentence}
  //     </div>
  //   </div>
  //   <p style="font-size: 0.8rem; margin: 8px 0;">${data.sharingText}</p>
  //   <p style="font-size: 0.85rem; font-weight: bold;">${data.name}</p>
  // `;

  //   return container;
  // }

  function createPreviewElement(data) {
    const container = document.createElement('div');

    // ✅ On force les dimensions Story
    container.style.width = '360px';
    container.style.height = '640px';
    container.style.padding = '12px';
    container.style.boxSizing = 'border-box';
    container.style.background = '#fff';
    container.style.fontFamily = 'Arial, sans-serif';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.justifyContent = 'flex-start';

    // ✅ Injecte le HTML complet avec classes
    container.innerHTML = `
    <section class="sharing-block">
      <p>TENY SOA SAKAFO Alatsinainy 2A</p>
      <div class="image-container">
        <div class="background-image" style="background-image: url('${data.image}');"></div>
        <div class="sentence-overlay">${data.sentence}</div>
      </div>
      <p class="sharing-text">${data.sharingText}</p>
      <p class="sharing-name">${data.name}</p>
    </section>
  `;

    // ✅ Ajoute les styles à la main (comme dans ton fichier CSS)
    const style = document.createElement('style');
    style.textContent = `
    .sharing-block {
      display: flex;
      flex-direction: column;
      height: 100%;
      padding: 5px;
      box-sizing: border-box;
    }

    .sharing-block > p {
      margin: 0 0 5px;
      font-size: 0.8rem;
      line-height: 1.2;
    }

    .image-container {
      position: relative;
      overflow: hidden;
      flex-grow: 1;
      min-height: 320px;
      margin-bottom: 10px;
    }

.background-image {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: block;
}
e

    .sentence-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      background: rgba(255, 255, 255, 0.75);
      color: #111;
      font-size: 0.95rem;
      font-weight: 500;
      padding: 8px 12px;
      max-height: 2.8em;
      overflow: hidden;
    }

    .sharing-text {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
      font-size: 0.7rem;
    }

    .sharing-text,
    .sharing-name {
      flex-shrink: 0;
    }

    .sharing-name {
      font-weight: bold;
      font-size: 0.85rem;
    }
  `;

    container.appendChild(style);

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
