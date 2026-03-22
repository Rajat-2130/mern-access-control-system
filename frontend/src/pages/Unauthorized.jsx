import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <span style={styles.icon}>🚫</span>
        <h1 style={styles.title}>Access Denied</h1>
        <p style={styles.sub}>
          You don't have permission to view this page.
          This area is restricted to admins only.
        </p>
        <div style={styles.btnGroup}>
          <button style={styles.btnPrimary} onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </button>
          <button style={styles.btnSecondary} onClick={() => navigate(-1)}>
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page:        { minHeight: 'calc(100vh - 56px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', padding: '24px' },
  card:        { background: '#fff', borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', padding: '48px 40px', textAlign: 'center', maxWidth: '420px', width: '100%' },
  icon:        { fontSize: '56px' },
  title:       { margin: '16px 0 8px', color: '#1e293b', fontSize: '24px', fontWeight: 700 },
  sub:         { color: '#64748b', fontSize: '14px', lineHeight: 1.6, margin: '0 0 28px' },
  btnGroup:    { display: 'flex', gap: '12px', justifyContent: 'center' },
  btnPrimary:  { padding: '10px 22px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: 600, cursor: 'pointer' },
  btnSecondary:{ padding: '10px 22px', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: 600, cursor: 'pointer' },
};

export default Unauthorized;
