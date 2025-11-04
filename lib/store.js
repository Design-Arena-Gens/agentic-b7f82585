import bcrypt from 'bcryptjs';

// In-memory store (demo only)
const users = [];
const courses = [];

function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function findUserByEmail(email) {
  return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export function getUserById(id) {
  return users.find(u => u.id === id) || null;
}

export function createUser({ email, name, passwordPlain, role = 'user' }) {
  const existing = findUserByEmail(email);
  if (existing) throw new Error('Email already registered');
  const passwordHash = bcrypt.hashSync(passwordPlain, 10);
  const user = { id: createId(), email, name: name || email.split('@')[0], passwordHash, role };
  users.push(user);
  return { id: user.id, email: user.email, name: user.name, role: user.role };
}

export function validateUserPassword(email, passwordPlain) {
  const user = findUserByEmail(email);
  if (!user) return null;
  const ok = bcrypt.compareSync(passwordPlain, user.passwordHash);
  if (!ok) return null;
  return { id: user.id, email: user.email, name: user.name, role: user.role };
}

export function listCourses({ ownerId = null } = {}) {
  if (ownerId) return courses.filter(c => c.authorId === ownerId);
  return courses.slice().sort((a, b) => a.title.localeCompare(b.title));
}

export function getCourse(id) {
  return courses.find(c => c.id === id) || null;
}

export function createCourse({ title, description, price, authorId }) {
  const course = { id: createId(), title, description, price: Number(price) || 0, authorId, createdAt: new Date().toISOString() };
  courses.push(course);
  return course;
}

export function updateCourse(id, data) {
  const c = getCourse(id);
  if (!c) return null;
  Object.assign(c, {
    title: data.title ?? c.title,
    description: data.description ?? c.description,
    price: data.price != null ? Number(data.price) : c.price,
  });
  return c;
}

export function deleteCourse(id) {
  const idx = courses.findIndex(c => c.id === id);
  if (idx === -1) return false;
  courses.splice(idx, 1);
  return true;
}

// Seed demo admin and example courses
(function seed() {
  if (users.length === 0) {
    const adminPassword = 'admin1234';
    const adminHash = bcrypt.hashSync(adminPassword, 10);
    const admin = { id: createId(), email: 'admin@demo.com', name: 'Admin', passwordHash: adminHash, role: 'admin' };
    users.push(admin);

    const authorId = admin.id;
    courses.push(
      { id: createId(), title: 'JavaScript for Beginners', description: 'Learn JS from scratch', price: 19.99, authorId, createdAt: new Date().toISOString() },
      { id: createId(), title: 'Advanced React Patterns', description: 'Build scalable React apps', price: 29.99, authorId, createdAt: new Date().toISOString() },
      { id: createId(), title: 'Next.js Fullstack Essentials', description: 'SSR, ISR, API routes', price: 24.99, authorId, createdAt: new Date().toISOString() },
    );
  }
})();

export const __debug = { users, courses };
