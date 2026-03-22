import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, isAdmin } = useAuth();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.avatar}>{user?.name?.[0]?.toUpperCase()}</div>
        <h2 style={styles.name}>{user?.name}</h2>
        <span style={isAdmin ? styles.adminBadge : styles.userBadge}>
          {isAdmin ? '👑 Admin' : '👤 User'}
        </span>

        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <span style={styles.label}>Email</span>
            <span style={styles.value}>{user?.email}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.label}>Role</span>
            <span style={styles.value}>{user?.role}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.label}>Access</span>
            <span style={styles.value}>{isAdmin ? 'Full — Admin + User routes' : 'Standard — User routes only'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page:       { minHeight: 'calc(100vh - 56px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', padding: '24px' },
  card:       { background: '#fff', borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', padding: '40px', textAlign: 'center', width: '100%', maxWidth: '440px' },
  avatar:     { width: '72px', height: '72px', borderRadius: '50%', background: '#3b82f6', color: '#fff', fontSize: '28px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' },
  name:       { margin: '0 0 10px', color: '#1e293b', fontSize: '22px' },
  adminBadge: { background: '#fef9c3', color: '#854d0e', padding: '4px 14px', borderRadius: '12px', fontSize: '13px', fontWeight: 600 },
  userBadge:  { background: '#dbeafe', color: '#1d4ed8', padding: '4px 14px', borderRadius: '12px', fontSize: '13px', fontWeight: 600 },
  infoGrid:   { marginTop: '28px', textAlign: 'left' },
  infoItem:   { display: 'flex', flexDirection: 'column', padding: '12px 0', borderBottom: '1px solid #f1f5f9' },
  label:      { fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' },
  value:      { fontSize: '15px', color: '#334155', fontWeight: 500 },
};

export default Profile;
