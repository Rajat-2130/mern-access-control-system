import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const AdminPanel = () => {
  const { user: currentUser } = useAuth();
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchUsers = () => {
    setLoading(true);
    api.get('/admin/users')
      .then((res) => setUsers(res.data.users))
      .catch(() => setMessage('Failed to load users.'))
      .finally(() => setLoading(false));
  };

  useEffect(fetchUsers, []);

  const changeRole = async (id, newRole) => {
    try {
      const res = await api.patch(`/admin/users/${id}/role`, { role: newRole });
      setMessage(res.data.message);
      fetchUsers();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update role.');
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      const res = await api.delete(`/admin/users/${id}`);
      setMessage(res.data.message);
      fetchUsers();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to delete user.');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>👑 Admin Panel</h1>
        <p style={styles.sub}>Manage all users and their roles</p>
      </div>

      {message && (
        <div style={styles.toast} onClick={() => setMessage('')}>
          {message} <span style={{ opacity: 0.5 }}>✕</span>
        </div>
      )}

      {loading ? (
        <p style={{ color: '#64748b' }}>Loading users…</p>
      ) : (
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                {['Name', 'Email', 'Role', 'Joined', 'Actions'].map((h) => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} style={u._id === currentUser._id ? styles.selfRow : {}}>
                  <td style={styles.td}>
                    {u.name}
                    {u._id === currentUser._id && (
                      <span style={styles.youBadge}>you</span>
                    )}
                  </td>
                  <td style={styles.td}>{u.email}</td>
                  <td style={styles.td}>
                    <span style={u.role === 'admin' ? styles.adminBadge : styles.userBadge}>
                      {u.role}
                    </span>
                  </td>
                  <td style={styles.td}>
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td style={styles.td}>
                    {u._id !== currentUser._id && (
                      <div style={styles.actions}>
                        <button
                          style={u.role === 'admin' ? styles.btnDowngrade : styles.btnUpgrade}
                          onClick={() => changeRole(u._id, u.role === 'admin' ? 'user' : 'admin')}
                        >
                          {u.role === 'admin' ? '↓ Make User' : '↑ Make Admin'}
                        </button>
                        <button
                          style={styles.btnDelete}
                          onClick={() => deleteUser(u._id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const styles = {
  page:       { maxWidth: '900px', margin: '0 auto', padding: '32px 20px' },
  header:     { marginBottom: '24px' },
  title:      { margin: '0 0 4px', color: '#1e293b', fontSize: '24px', fontWeight: 700 },
  sub:        { margin: 0, color: '#64748b', fontSize: '14px' },
  toast:      { background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', padding: '10px 16px', borderRadius: '8px', marginBottom: '20px', cursor: 'pointer', fontSize: '14px', display: 'flex', justifyContent: 'space-between' },
  tableWrap:  { overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0' },
  table:      { width: '100%', borderCollapse: 'collapse', background: '#fff' },
  th:         { padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #e2e8f0', background: '#f8fafc' },
  td:         { padding: '14px 16px', fontSize: '14px', color: '#334155', borderBottom: '1px solid #f1f5f9', verticalAlign: 'middle' },
  selfRow:    { background: '#fffbeb' },
  youBadge:   { marginLeft: '6px', background: '#fef3c7', color: '#92400e', fontSize: '11px', padding: '2px 6px', borderRadius: '4px', fontWeight: 600 },
  adminBadge: { background: '#fef9c3', color: '#854d0e', padding: '3px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 600 },
  userBadge:  { background: '#dbeafe', color: '#1d4ed8', padding: '3px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 600 },
  actions:    { display: 'flex', gap: '8px' },
  btnUpgrade: { padding: '5px 10px', background: '#fbbf24', color: '#1c1917', border: 'none', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontWeight: 600 },
  btnDowngrade:{ padding: '5px 10px', background: '#e2e8f0', color: '#475569', border: 'none', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontWeight: 600 },
  btnDelete:  { padding: '5px 10px', background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', fontWeight: 600 },
};

export default AdminPanel;
