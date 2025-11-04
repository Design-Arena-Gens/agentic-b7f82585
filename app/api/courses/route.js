import { cookies } from 'next/headers';
import { getUserFromCookies } from '../../../lib/auth';
import { listCourses, createCourse } from '../../../lib/store';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const owner = searchParams.get('owner');
  if (owner === 'me') {
    const user = await getUserFromCookies(cookies());
    if (!user) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
    return Response.json({ courses: listCourses({ ownerId: user.id }) });
  }
  return Response.json({ courses: listCourses() });
}

export async function POST(request) {
  const user = await getUserFromCookies(cookies());
  if (!user) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  const body = await request.json();
  const { title, description, price } = body || {};
  if (!title || !description) return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });
  const course = createCourse({ title, description, price, authorId: user.id });
  return Response.json({ course }, { status: 201 });
}
