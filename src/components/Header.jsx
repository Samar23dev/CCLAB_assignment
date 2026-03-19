import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, profile, signOut, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleAuthClick = async () => {
    if (user) {
      await signOut();
      navigate('/');
    } else {
      navigate('/login');
    }
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <header>
      <div className="logo">
        <Link to="/"><img src="/images/logo3.png" alt="Hospital Management" /></Link>
      </div>

      <nav className={`navbar ${menuOpen ? 'active' : ''}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <a href="/#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="/#services" onClick={() => setMenuOpen(false)}>Service</a>
        <a href="/#reviews" onClick={() => setMenuOpen(false)}>Gallery</a>
        <a href="/#reviews" onClick={() => setMenuOpen(false)}>Blog</a>
        <a href="/#footer" onClick={() => setMenuOpen(false)}>Contact</a>
        {isAdmin && (
          <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin</Link>
        )}
      </nav>

      <div className="right-icons" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        {user && profile && (
          <div
            id="user-display"
            style={{
              fontSize: '1.5rem',
              color: 'var(--textcolor)',
              fontWeight: 'bold',
            }}
          >
            Hello, {profile.username || user.email}
          </div>
        )}
        <div
          id="menu-bars"
          className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}
          onClick={toggleMenu}
        ></div>
        <div className="btn" id="auth-button" onClick={handleAuthClick}>
          {user ? 'Logout' : 'Login'}
        </div>
      </div>
    </header>
  );
}
