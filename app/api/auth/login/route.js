import { validateUserPassword } from '../../../../lib/store';
import { signToken, createSessionCookie } from '../../../../lib/auth';

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, password } = body || {};
    if (!email || !password) {
      return new Response(JSON.stringify({ error: 'Email and password required' }), { status: 400 });
    }
    const user = validateUserPassword(email, password);
    if (!user) {
      return new Response(JSON.stringify({ error: 'Invalid credentials' }), { status: 401 });
    }
    const token = signToken({ id: user.id, email: user.email, name: user.name, role: user.role });
    const res = new Response(JSON.stringify({ user }), { status: 200 });
    res.headers.set('Set-Cookie', createSessionCookie(token));
    res.headers.set('Content-Type', 'application/json');
    return res;
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Login failed' }), { status: 400 });
  }
}
