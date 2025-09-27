import { Link } from 'react-router-dom';
import { FaSquarePlus } from 'react-icons/fa6';
import { FaCalendarPlus } from 'react-icons/fa6';
import './navbar.css';

export default function Navbar() {
  return (
    <section className="retro-navbar">
      <div className="nav-logo">
        <Link to={'/'}>Teny Soa Sakafo</Link>
      </div>
      <div className="nav-links">
        <Link to={'/create'}>
          <button>
            <FaSquarePlus className="icon" />
          </button>
        </Link>
        <Link to={'/calendar'}>
          <button>
            <FaCalendarPlus className="icon" />
          </button>
        </Link>
      </div>
    </section>
  );
}
