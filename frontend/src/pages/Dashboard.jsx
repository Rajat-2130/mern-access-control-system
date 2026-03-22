import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const [serverMsg, setServerMsg] = useState('');

  useEffect(() => {
    api.get('/dashboard')
      .then((res) => setServerMsg(res.data.message))
      .catch(() => setServerMsg('Could not reach server.'));
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <span style={styles.emoji}>{isAdmin ? '👑' : '👋'}</span>
        <h1 style={styles.heading}>Hello, {user?.name}!</h1>
        <p style={styles.sub}>{serverMsg}</p>
      </div>

      <div style={styles.grid}>
        <div style={{ ...styles.card, ...styles.blueCard }}>
          <h3 style={styles.cardTitle}>Your Role</h3>
          <p style={styles.cardValue}>{user?.role?.toUpperCase()}</p>
        </div>

        <div style={{ ...styles.card, ...styles.greenCard }}>
          <h3 style={styles.cardTitle}>Email</h3>
          <p style={styles.cardValue}>{user?.email}</p>
        </div>

        <div style={{ ...styles.card, ...styles.purpleCard }}>
          <h3 style={styles.cardTitle}>Access Level</h3>
          <p style={styles.cardValue}>{isAdmin ? 'Full Access' : 'Standard'}</p>
        </div>
      </div>

      {isAdmin && (
        <div style={styles.adminTip}>
          <strong>Admin tip:</strong> Visit the <a href="/admin" style={styles.link}>Admin Panel</a> to manage users and change roles.
        </div>
      )}
    </div>
  );
};

const styles = {
  page:      { maxWidth: '860px', margin: '0 auto', padding: '32px 20px' },
  hero:      { textAlign: 'center', marginBottom: '40px' },
  emoji:     { fontSize: '48px' },
  heading:   { fontSize: '28px', color: '#1e293b', margin: '8px 0 4px' },
  sub:       { color: '#64748b', fontSize: '15px', margin: 0 },
  grid:      { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' },
  card:      { padding: '24px', borderRadius: '12px', textAlign: 'center' },
  blueCard:  { background: '#eff6ff', border: '1px solid #bfdbfe' },
  greenCard: { background: '#f0fdf4', border: '1px solid #bbf7d0' },
  purpleCard:{ background: '#faf5ff', border: '1px solid #e9d5ff' },
  cardTitle: { margin: '0 0 8px', fontSize: '13px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' },
  cardValue: { margin: 0, fontSize: '18px', fontWeight: 700, color: '#1e293b' },
  adminTip:  { background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '10px', padding: '14px 18px', fontSize: '14px', color: '#92400e' },
  link:      { color: '#d97706', fontWeight: 600 },
};

export default Dashboard;
