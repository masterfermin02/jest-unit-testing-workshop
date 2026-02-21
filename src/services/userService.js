const { sendEmail } = require('../infra/emailClient');

/**
 * User service — orchestrates user-related business logic.
 * Depends on emailClient for side effects (always mock in tests).
 */

// Simulated in-memory user store
const users = new Map();
let nextId = 1;

/**
 * Creates a new user and sends a welcome email.
 * @param {{ name: string, email: string }} userData
 * @returns {Promise<{ id: number, name: string, email: string }>}
 */
async function createUser({ name, email }) {
  if (!name || !email) {
    throw new Error('name and email are required');
  }

  const existing = [...users.values()].find((u) => u.email === email);
  if (existing) {
    throw new Error(`User with email "${email}" already exists`);
  }

  const user = { id: nextId++, name, email };
  users.set(user.id, user);

  await sendEmail({
    to: email,
    subject: 'Welcome!',
    body: `Hi ${name}, your account has been created.`,
  });

  return user;
}

/**
 * Finds a user by id.
 * @param {number} id
 * @returns {{ id: number, name: string, email: string } | null}
 */
function findUserById(id) {
  return users.get(id) ?? null;
}

/**
 * Resets the in-memory store (useful in test beforeEach hooks).
 */
function _reset() {
  users.clear();
  nextId = 1;
}

module.exports = { createUser, findUserById, _reset };
