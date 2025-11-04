"use client";
import { useState } from 'react';

export default function DashboardClient({ user, initialCourses }) {
  const [courses, setCourses] = useState(initialCourses);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState(null);

  async function createCourse(e) {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/courses', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, description, price }) });
    if (res.ok) {
      const data = await res.json();
      setCourses([data.course, ...courses]);
      setTitle(''); setDescription(''); setPrice('');
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'Failed to create');
    }
  }

  async function removeCourse(id) {
    const res = await fetch(`/api/courses/${id}`, { method: 'DELETE' });
    if (res.status === 204) setCourses(courses.filter(c => c.id !== id));
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p className="small">Logged in as {user.email}</p>

      <div className="card" style={{marginTop:16}}>
        <h2>Create a new course</h2>
        <form className="form" onSubmit={createCourse}>
          <input className="input" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
          <textarea className="input" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required rows={4} />
          <input className="input" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
          {error && <div className="small" style={{color:'#b91c1c'}}>{error}</div>}
          <button className="btn" type="submit">Create</button>
        </form>
      </div>

      <h2 style={{marginTop:24}}>Your courses</h2>
      <div className="grid" style={{marginTop:12}}>
        {courses.map(c => (
          <div className="card" key={c.id}>
            <div style={{display:'flex', justifyContent:'space-between', gap:8}}>
              <strong>{c.title}</strong>
              <button className="btn secondary" onClick={() => removeCourse(c.id)}>Delete</button>
            </div>
            <div className="small">${c.price?.toFixed?.(2) ?? c.price}</div>
            <p>{c.description}</p>
          </div>
        ))}
        {courses.length === 0 && <div className="small">No courses yet.</div>}
      </div>
    </div>
  );
}
