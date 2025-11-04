import { createUser } from '../../../../lib/store';
import { signToken, createSessionCookie } from '../../../../lib/auth';

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, password, name } = body || {};
    if (!email || !password) {
      return new Response(JSON.stringify({ error: 'Email and password required' }), { status: 400 });
    }
    const user = createUser({ email, name, passwordPlain: password });
    const token = signToken({ id: user.id, email: user.email, name: user.name, role: user.role });
    const res = new Response(JSON.stringify({ user }), { status: 201 });
    res.headers.set('Set-Cookie', createSessionCookie(token));
    res.headers.set('Content-Type', 'application/json');
    return res;
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message || 'Registration failed' }), { status: 400 });
  }
}
