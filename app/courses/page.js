import Link from 'next/link';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

export default async function CoursesPage() {
  const h = headers();
  const proto = h.get('x-forwarded-proto') || 'http';
  const host = h.get('host') || 'localhost:3000';
  const base = `${proto}://${host}`;
  const res = await fetch(`${base}/api/courses`, { cache: 'no-store' });
  const data = await res.json();
  const courses = data.courses || [];
  return (
    <div>
      <h1>Courses</h1>
      <div className="grid" style={{marginTop: 16}}>
        {courses.map(c => (
          <Link key={c.id} href={`/courses/${c.id}`} className="card">
            <strong>{c.title}</strong>
            <div className="small">${c.price?.toFixed?.(2) ?? c.price}</div>
            <p>{c.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
