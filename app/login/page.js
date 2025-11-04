"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@demo.com');
  const [password, setPassword] = useState('admin1234');
  const [error, setError] = useState(null);
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    if (res.ok) {
      router.push('/dashboard');
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'Login failed');
    }
  }

  return (
    <div style={{maxWidth: 420, margin: '0 auto'}}>
      <h1>Login</h1>
      <p className="small">Use the demo account or your own.</p>
      <form className="form" onSubmit={onSubmit}>
        <label>Email</label>
        <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label>Password</label>
        <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        {error && <div className="small" style={{color:'#b91c1c'}}>{error}</div>}
        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  );
}
