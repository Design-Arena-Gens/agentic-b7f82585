import './globals.css';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { getUserFromCookies } from '../lib/auth';

export const metadata = { title: 'Agentic Learning', description: 'A demo learning platform' };

export default async function RootLayout({ children }) {
  const storeCookies = cookies();
  const user = await getUserFromCookies(storeCookies);
  return (
    <html lang="en">
      <body>
        <nav className="nav">
          <Link href="/">Agentic Learning</Link>
          <Link href="/courses">Courses</Link>
          <div className="spacer" />
          {user ? (
            <>
              <span className="small">Hi, {user.name || user.email}</span>
              <form action="/api/auth/logout" method="post">
                <button className="btn secondary" type="submit">Logout</button>
              </form>
              <Link className="btn" href="/dashboard">Dashboard</Link>
            </>
          ) : (
            <>
              <Link className="btn secondary" href="/login">Login</Link>
              <Link className="btn" href="/register">Register</Link>
            </>
          )}
        </nav>
        <div className="container">{children}</div>
      </body>
    </html>
  );
}
