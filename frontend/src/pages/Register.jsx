import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]     = useState({ name: '', email: '', password: '' });
  const [error, setError]   = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const result = await register(form.name, form.email, form.password, form.role);
    if (result.success) {
      setSuccess('Account created! Redirecting to login…');
      setTimeout(() => navigate('/login'), 1500);
    } else {
      setError(result.message);
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.sub}>Fill in the details below to get started.</p>

        {error   && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Full Name</label>
          <input
            style={styles.input} type="text" name="name"
            placeholder="John Doe" value={form.name}
            onChange={handleChange} required
          />

          <label style={styles.label}>Email</label>
          <input
            style={styles.input} type="email" name="email"
            placeholder="you@example.com" value={form.email}
            onChange={handleChange} required
          />

          <label style={styles.label}>Password</label>
          <input
            style={styles.input} type="password" name="password"
            placeholder="Min 6 characters" value={form.password}
            onChange={handleChange} required
          />

          

          <button style={styles.btn} type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={styles.link}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  wrapper: { minHeight: 'calc(100vh - 56px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' },
  card:    { background: '#fff', padding: '36px', borderRadius: '12px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', width: '100%', maxWidth: '420px' },
  title:   { margin: '0 0 6px', color: '#1e293b', fontSize: '22px', fontWeight: 700 },
  sub:     { margin: '0 0 24px', color: '#64748b', fontSize: '14px' },
  label:   { display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: 600, color: '#374151' },
  input:   { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1.5px solid #e2e8f0', fontSize: '14px', marginBottom: '16px', boxSizing: 'border-box', outline: 'none' },
  btn:     { width: '100%', padding: '12px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 600, cursor: 'pointer' },
  error:   { background: '#fee2e2', color: '#dc2626', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' },
  success: { background: '#dcfce7', color: '#16a34a', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' },
  footer:  { textAlign: 'center', marginTop: '20px', fontSize: '13px', color: '#64748b' },
  link:    { color: '#3b82f6', textDecoration: 'none', fontWeight: 600 },
};

export default Register;
