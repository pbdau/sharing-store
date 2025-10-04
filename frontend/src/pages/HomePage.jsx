import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './homePage.css';
import mockSharings from '../../mock/mocksharing';

export default function HomePage() {
  // const [sharings, setSharings] = useState(mockSharings);
  const [sharings, setSharings] = useState([]);

  async function fetchSharings() {
    try {
      const res = await fetch('http://localhost:5000/api/sharings');
      const response = await res.json();
      console.log('Réponse de backend: ', response.data);
      setSharings(response.data);
    } catch (error) {
      console.error('Erreur dans fetching: ', error);
    }
  }

  useEffect(() => {
    console.log('HomePage mounted');
    fetchSharings();
  }, []);

  async function deleteSharing(id) {
    try {
      const res = await fetch(`http://localhost:5000/api/sharings/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setSharings((prevSharings) => prevSharings.filter((s) => s._id !== id)); // update the ui without refresh
      } else {
        console.error('Échec de la suppression: ', res.status);
      }
    } catch (error) {
      console.error('Erreur pendant la suppression: ', error.message);
    }
  }

  async function updateSharing(id) {
    const res = await fetch(`http://localhost:5000/api/sharings/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ed),
    });
  }

  const sharingList = sharings.map((share, index) => {
    return (
      <section className="sharing-card" key={index}>
        <section className="sharing-block">
          <p className="sharing-title">TENY SOA SAKAFO</p>
          <div className="sharing-infos">
            <span className="sharing-day">Alatsinainy 2A</span>
            <span className="sharing-ref">Lc 6, 1-15</span>
            <span className="sharing-date">30-09-2025</span>
          </div>
          <p className="sharing-sentence">"{share.sentence}"</p>
          <div className="image-container">
            <img src={share.image} alt={share.name} />
          </div>
          <span className="sharing-text">{share.sharingText}</span>
          <span className="sharing-name">{share.name}</span>
        </section>
        <div className="sharing-buttons">
          <button onClick={() => deleteSharing(share._id)}>Supprimer</button>
          <Link to={`eddiv${share._id}`}>
            <button>Modifier</button>
          </Link>
        </div>
      </section>
    );
  });

  return (
    <section className="homepage-container">
      <h1>Current Sharing</h1>
      {sharings.length === 0 ? (
        <section>
          <p>No sharing found !</p>
          <Link to={'/create'}>Create new Sharing</Link>
        </section>
      ) : (
        <section className="list-container">{sharingList}</section>
      )}
    </section>
  );
}
