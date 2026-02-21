// ─────────────────────────────────────────────
// WORKSHOP BLOCK 3 — Mocking Dependencies
// ─────────────────────────────────────────────
// Key concepts:
//   • jest.mock() replaces a whole module
//   • mockResolvedValue / mockRejectedValue
//   • expect(mock).toHaveBeenCalledWith(...)
//   • beforeEach for test isolation
//
// Reference: exercises/exercise-3-mocking.md
// ─────────────────────────────────────────────

// Step 1: Mock the email module BEFORE importing the service
// jest.mock('../infra/emailClient');

const { sendEmail } = require('../infra/emailClient');
const { createUser, findUserById, _reset } = require('./userService');

beforeEach(() => {
  _reset();          // clear in-memory user store between tests
  jest.clearAllMocks();
  // Step 2: Configure what sendEmail returns by default
  // sendEmail.mockResolvedValue({ messageId: 'mock-msg-001' });
});

describe('createUser()', () => {
  it('creates a user and returns the user object', async () => {
    // TODO
  });

  it('sends a welcome email after creation', async () => {
    // TODO
  });

  it('throws when email is already in use', async () => {
    // TODO
  });

  it('throws when required fields are missing', async () => {
    // TODO
  });

  it('does NOT send an email when creation fails', async () => {
    // TODO
  });
});

describe('findUserById()', () => {
  it('returns the user when found', async () => {
    // TODO
  });

  it('returns null for an unknown id', () => {
    // TODO
  });
});
