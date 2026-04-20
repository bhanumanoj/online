
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  
  const [form, setForm] = useState({ email: '', password: '', fullName: '' });
  const [message, setMessage] = useState('');
  const { register } = useAuth();


  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await register(form.email, form.password, form.fullName);
      setMessage('Registered! Please login.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto' }}>
      <h2>Register</h2>
      <form onSubmit={onSubmit}>
        <label>Full Name</label>
        <input value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} />
        <label>Email</label>
        <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <label>Password</label>
        <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Register</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
