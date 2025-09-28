import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import download from 'downloadjs';
import { useState } from 'react';
import './createPage.css';

export default function CreatePage() {
  const navigate = useNavigate();
  const [imageDataUrl, setImageDataUrl] = useState('');

  function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageDataUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }

  async function handleAddSharing(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const imageUrl = formData.get('imageUrl');
    const newData = {
      name: formData.get('name'),
      sentence: formData.get('sentence'),
      sharingText: formData.get('sharingText'),
      image: imageUrl, // On passe l'URL directement
    };

    const previewElement = createPreviewElement(newData);

    // Style visible et centré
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

    // Message de chargement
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

    await new Promise((resolve) => setTimeout(resolve, 2000));

    try {
      const canvas = await html2canvas(previewElement, {
        backgroundColor: '#ffffff',
        useCORS: true,
        scale: 2,
      });
      const dataUrl = canvas.toDataURL('image/png');

      // Popup test
      const imgWindow = window.open('');
      imgWindow.document.write(`<img src="${dataUrl}" style="width:100%">`);

      download(dataUrl, `${newData.name}-story.png`);
    } catch (err) {
      console.error('Erreur html2canvas:', err);
    }

    document.body.removeChild(previewElement);
    document.body.removeChild(message);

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

    container.style.width = '360px';
    container.style.height = '640px';
    container.style.padding = '12px';
    container.style.boxSizing = 'border-box';
    container.style.background = '#fff';
    container.style.fontFamily = 'Arial, sans-serif';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.justifyContent = 'flex-start';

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

          {/* <label htmlFor="imageId">Sary:</label>
          <input
            type="file"
            id="imageId"
            name="image"
            accept="image/*"
            onChange={handleImageUpload}
          /> */}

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
