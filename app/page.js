import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      <h1>Learn anything. Teach anything.</h1>
      <p className="small">A simplified Udemy-style demo you can deploy to Vercel.</p>
      <div style={{marginTop: 16}}>
        <Link className="btn" href="/courses">Browse Courses</Link>
        <Link className="btn secondary" href="/login" style={{marginLeft: 8}}>Start Teaching</Link>
      </div>
      <section style={{marginTop: 32}}>
        <h2>What you get</h2>
        <ul>
          <li>Authentication with JWT in HttpOnly cookie</li>
          <li>Courses API with CRUD</li>
          <li>Demo data seeded in-memory</li>
          <li>Minimal dashboard to manage courses</li>
          <li>Mobile app skeleton (Expo)</li>
        </ul>
      </section>
    </div>
  );
}
