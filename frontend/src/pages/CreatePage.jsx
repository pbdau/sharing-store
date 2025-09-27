import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './createPage.css';

// partage TSS {chapitre, versets, jour liturgique, date, texte de l'evangile, partage personnel, image, l'auteur}

export default function CreatePage() {
  // const [newSharing, setNewSharing] = useState({
  //   name: '',
  //   sentence: '',
  //   sharingText: '',
  //   image: '',
  // });
  const navigate = useNavigate();

  // function handleAddSharing(formData) {
  //   const newData = {
  //     name: formData.get('name'),
  //     sentence: formData.get('sentence'),
  //     sharingText: formData.get('sharingText'),
  //     image: formData.get('image'),
  //   };

  //   // setNewSharing(newData);
  //   sendToApi(newData);
  // }

  async function handleAddSharing(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const newData = {
      name: formData.get('name'),
      sentence: formData.get('sentence'),
      sharingText: formData.get('sharingText'),
      image: formData.get('image'),
    };

    const success = await sendToApi(newData);
    if (success) {
      navigate('/'); // redirection page d'accueil
    }
  }

  async function sendToApi(data) {
    try {
      const res = await fetch('http://localhost:5000/api/sharings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      // console.log(data);

      if (!res.ok) {
        throw new Error("Échec de l'envoi vers l'API");
      }

      return res.json();
    } catch (error) {
      console.error('Erreur API:', error.message);
    }
  }

  return (
    <section className="createpage-container">
      <h1>Create new Sharing</h1>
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

          <label htmlFor="imagId">Sary:</label>
          <input type="text" id="iamgeId" name="image" />

          <button>Add Sharing</button>
        </form>
      </section>
    </section>
  );
}
