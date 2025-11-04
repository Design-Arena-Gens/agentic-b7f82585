"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password }) });
    if (res.ok) {
      router.push('/dashboard');
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'Registration failed');
    }
  }

  return (
    <div style={{maxWidth: 420, margin: '0 auto'}}>
      <h1>Create your account</h1>
      <form className="form" onSubmit={onSubmit}>
        <label>Name</label>
        <input className="input" type="text" value={name} onChange={e => setName(e.target.value)} />
        <label>Email</label>
        <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label>Password</label>
        <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        {error && <div className="small" style={{color:'#b91c1c'}}>{error}</div>}
        <button className="btn" type="submit">Register</button>
      </form>
    </div>
  );
}
