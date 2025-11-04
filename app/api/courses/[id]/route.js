import { cookies } from 'next/headers';
import { getUserFromCookies } from '../../../../lib/auth';
import { getCourse, updateCourse, deleteCourse } from '../../../../lib/store';

export async function GET(_request, { params }) {
  const course = getCourse(params.id);
  if (!course) return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 });
  return Response.json({ course });
}

export async function PUT(request, { params }) {
  const user = await getUserFromCookies(cookies());
  if (!user) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  const current = getCourse(params.id);
  if (!current) return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 });
  const canEdit = current.authorId === user.id || user.role === 'admin';
  if (!canEdit) return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403 });
  const data = await request.json();
  const updated = updateCourse(params.id, data || {});
  return Response.json({ course: updated });
}

export async function DELETE(_request, { params }) {
  const user = await getUserFromCookies(cookies());
  if (!user) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  const current = getCourse(params.id);
  if (!current) return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 });
  const canEdit = current.authorId === user.id || user.role === 'admin';
  if (!canEdit) return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403 });
  const ok = deleteCourse(params.id);
  if (!ok) return new Response(JSON.stringify({ error: 'Delete failed' }), { status: 400 });
  return new Response(null, { status: 204 });
}
