import { headers } from 'next/headers';

export default async function CourseDetail({ params }) {
  const h = headers();
  const proto = h.get('x-forwarded-proto') || 'http';
  const host = h.get('host') || 'localhost:3000';
  const base = `${proto}://${host}`;
  const res = await fetch(`${base}/api/courses/${params.id}`, { cache: 'no-store' });
  if (!res.ok) {
    return <div><h1>Course not found</h1></div>;
  }
  const { course } = await res.json();
  return (
    <div>
      <h1>{course.title}</h1>
      <div className="small">${course.price?.toFixed?.(2) ?? course.price}</div>
      <p>{course.description}</p>
    </div>
  );
}
