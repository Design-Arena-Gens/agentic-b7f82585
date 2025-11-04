import { cookies, headers } from 'next/headers';
import { getUserFromCookies } from '../../lib/auth';
import DashboardClient from './ui';

export default async function DashboardPage() {
  const user = await getUserFromCookies(cookies());
  if (!user) {
    return (
      <div>
        <h1>Unauthorized</h1>
        <p>Please login to access your dashboard.</p>
      </div>
    );
  }
  const h = headers();
  const proto = h.get('x-forwarded-proto') || 'http';
  const host = h.get('host') || 'localhost:3000';
  const base = `${proto}://${host}`;
  const res = await fetch(`${base}/api/courses?owner=me`, { cache: 'no-store' });
  const data = await res.json();
  const myCourses = data.courses || [];
  return <DashboardClient user={user} initialCourses={myCourses} />;
}
