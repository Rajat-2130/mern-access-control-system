import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/dashboard" style={styles.brand}>🔐 MERN Auth</Link>

      <div style={styles.links}>
        {user ? (
          <>
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            <Link to="/profile"   style={styles.link}>Profile</Link>
            {isAdmin && <Link to="/admin" style={{ ...styles.link, ...styles.adminLink }}>Admin Panel</Link>}

            <span style={styles.roleBadge}>
              {isAdmin ? '👑 Admin' : '👤 User'}
            </span>

            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login"    style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 24px',
    height: '56px',
    background: '#1e293b',
    color: '#f1f5f9',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  brand: {
    color: '#60a5fa',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '18px',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  link: {
    color: '#cbd5e1',
    textDecoration: 'none',
    fontSize: '14px',
  },
  adminLink: {
    color: '#fbbf24',
    fontWeight: 600,
  },
  roleBadge: {
    background: '#334155',
    color: '#94a3b8',
    padding: '3px 10px',
    borderRadius: '12px',
    fontSize: '12px',
  },
  logoutBtn: {
    background: '#ef4444',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    padding: '6px 14px',
    cursor: 'pointer',
    fontSize: '13px',
  },
};

export default Navbar;
