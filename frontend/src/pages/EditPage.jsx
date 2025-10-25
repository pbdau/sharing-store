import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditPage() {
  const [sharing, setSharing] = useState({
    name: '',
    sentence: '',
    sharingText: '',
    image: '',
  });
  const { id } = useParams(); // Récupération de l'ID depuis l'URL
  const nav = useNavigate();

  // Chargement des données existantes du produit à éditer
  useEffect(() => {
    fetchSharing();
  }, []);

  async function fetchSharing() {
    try {
      const res = await fetch(`https://sharing-store.onrender.com/api/sharings/${id}`);
      const data = await res.json();
      console.log(data);
      //Remplissage du form avec les données existantes
      setSharing({
        name: data.data.name,
        sentence: data.data.sentence,
        sharingText: data.data.sharingText,
        image: data.data.image,
      });
    } catch (error) {
      console.error('Erreur lors du chargement du partage: ', error.message);
    }
  }

  // Gère la modification des champs
  function handleChange(e) {
    const { name, value } = e.target; // extrait le "name" et la "value" depuis l'élément HTML qui a déclenché l'événement.
    setSharing((prevSharing) => ({
      // On met à jour l'état `sharing` en gardant les anciennes valeurs
      ...prevSharing,
      [name]: value,
    }));
  }

  //Soumission des nouvelles data
  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const res = await fetch(`https://sharing-store.onrender.com/api/sharings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sharing),
      });

      if (res.ok) {
        alert('Partage modifié avece succes');
        nav('/'); // redirection
      } else {
        alert('Erreur lors de la modification');
      }
    } catch (error) {
      console.error('Error API: ', error.message);
    }
  }

  // Annuler
  function handleCancel() {
    nav('/');
  }

  return (
    <section>
      <h1>✏️ Edit Sharing</h1>
      <section className="new-sharing-container">
        <form onSubmit={handleSubmit}>
          <label htmlFor="nameId">Anarana:</label>
          <input
            type="text"
            id="nameId"
            name="name"
            value={sharing.name}
            onChange={handleChange}
          />

          <label htmlFor="sentenceId">Fehezanteny nanamarika: </label>
          <input
            type="text"
            id="sentenceId"
            name="sentence"
            value={sharing.sentence}
            onChange={handleChange}
          />

          <label htmlFor="sharingTextId">Fampizarana:</label>
          <input
            type="text"
            id="sharingTextId"
            name="sharingText"
            value={sharing.sharingText}
            onChange={handleChange}
          />

          <label htmlFor="imagId">Sary:</label>
          <input
            type="text"
            id="iamgeId"
            name="image"
            value={sharing.image}
            onChange={handleChange}
          />

          <div>
            <button type="submit">Modifier</button>
            <button onClick={handleCancel}>Annuler</button>
          </div>
        </form>
      </section>
    </section>
  );
}
