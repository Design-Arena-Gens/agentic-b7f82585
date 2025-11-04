import jwt from 'jsonwebtoken';

const TOKEN_COOKIE = 'session_token';
const ONE_DAY_SECONDS = 60 * 60 * 24;
const SEVEN_DAYS_SECONDS = ONE_DAY_SECONDS * 7;

export const AUTH_SECRET = process.env.AUTH_SECRET || 'dev-secret-change-me';

export function signToken(payload) {
  return jwt.sign(payload, AUTH_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, AUTH_SECRET);
  } catch (e) {
    return null;
  }
}

export function createSessionCookie(token) {
  const attrs = [
    `${TOKEN_COOKIE}=${token}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${SEVEN_DAYS_SECONDS}`,
  ];
  if (process.env.NODE_ENV === 'production') attrs.push('Secure');
  return attrs.join('; ');
}

export function clearSessionCookie() {
  const attrs = [
    `${TOKEN_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`,
  ];
  if (process.env.NODE_ENV === 'production') attrs.push('Secure');
  return attrs.join('; ');
}

export async function getUserFromCookies(cookiesStore) {
  const token = cookiesStore.get(TOKEN_COOKIE)?.value;
  if (!token) return null;
  const decoded = verifyToken(token);
  if (!decoded) return null;
  // token carries id, email, name
  return { id: decoded.id, email: decoded.email, name: decoded.name, role: decoded.role };
}
