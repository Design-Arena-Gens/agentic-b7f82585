import { clearSessionCookie } from '../../../../lib/auth';

export async function POST() {
  const res = new Response(null, { status: 204 });
  res.headers.set('Set-Cookie', clearSessionCookie());
  return res;
}
