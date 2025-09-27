import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './homePage.css';
import mockSharings from '../../mock/mocksharing';

export default function HomePage() {
  const [sharings, setSharings] = useState(mockSharings);

  // async function fetchSharings() {
  //   try {
  //     const res = await fetch('http://localhost:5000/api/sharings');
  //     const response = await res.json();
  //     console.log(response.data);
  //     setSharings(response.data);
  //   } catch (error) {
  //     console.error('Erreur: ', error.message);
  //   }
  // }

  // useEffect(() => {
  //   fetchSharings();
  // }, []);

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

  // async function updateSharing(id) {
  //   const res = await fetch(`http://localhost:5000/api/sharings/${id}`, {
  //     method: 'PUT',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify(ed),
  //   });
  // }

  const sharingList = sharings.map((share, index) => {
    return (
      // <div key={index}>
      //   <p>{share.name}</p>
      //   <p>{share.sentence}</p>
      //   <p>{share.sharingText}</p>
      //   <p>{share.image}</p>
      //   <button onClick={() => deleteSharing(share._id)}>Supprimer</button>
      //   <Link to={`edit/${share._id}`}>
      //     <button>Modifier</button>
      //   </Link>
      //   {/* <button onClick={() => updateSharing(share._id)}>Modifier</button> */}
      // </div>

      <section className="sharing-card" key={index}>
        <section className="sharing-block">
          <p>TENY SOA SAKAFO Alatsinainy 2A</p>
          <div className="image-container">
            <img src={share.image} alt={share.name} />
            <div className="sentence-overlay">{share.sentence}</div>
          </div>
          <p className="sharing-text">{share.sharingText}</p>
          <p className="sharing-name">{share.name}</p>
        </section>
        <div className="sharing-buttons">
          <button onClick={() => deleteSharing(share._id)}>Supprimer</button>
          <Link to={`eddiv${share._id}`}>
            <button>Modifier</button>
          </Link>
        </div>
      </section>

      // <div key={index}>
      //   <div className="sharing-wrapper">
      //     <section className="sharing-card" key={index}>
      //       <h2>{share.title}</h2>
      //       <div className="image-container">
      //         <img src={share.image} alt={share.name} />
      //         <div className="sentence-overlay">{share.sentence}</div>
      //       </div>
      //       <p className="sharing-text">{share.sharingText}</p>
      //       <p className="sharing-name">{share.name}</p>
      //     </section>

      //     <div className="sharing-buttons">
      //       <button onClick={() => deleteSharing(share._id)}>Supprimer</button>
      //       <Link to={`edit/${share._id}`}>
      //         <button>Modifier</button>
      //       </Link>
      //     </div>
      //   </div>
      // </div>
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
