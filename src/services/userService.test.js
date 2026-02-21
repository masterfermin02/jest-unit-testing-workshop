// ─────────────────────────────────────────────
// WORKSHOP BLOCK 3 — Mocking Dependencies
// ─────────────────────────────────────────────
// Key concepts:
//   • jest.mock() replaces a whole module
//   • mockResolvedValue / mockRejectedValue
//   • expect(mock).toHaveBeenCalledWith(...)
//   • beforeEach for test isolation
// ─────────────────────────────────────────────

// Mock BEFORE importing the module under test
jest.mock('../infra/emailClient');

const { sendEmail } = require('../infra/emailClient');
const { createUser, findUserById, _reset } = require('./userService');

beforeEach(() => {
  _reset(); // clear in-memory store between tests
  jest.clearAllMocks(); // reset call counts / return values
  sendEmail.mockResolvedValue({ messageId: 'mock-msg-001' });
});

describe('createUser()', () => {
  it('creates a user and returns the user object', async () => {
    const user = await createUser({ name: 'Alice', email: 'alice@example.com' });

    expect(user).toMatchObject({ name: 'Alice', email: 'alice@example.com' });
    expect(user.id).toBeDefined();
  });

  it('sends a welcome email after creation', async () => {
    await createUser({ name: 'Bob', email: 'bob@example.com' });

    expect(sendEmail).toHaveBeenCalledTimes(1);
    expect(sendEmail).toHaveBeenCalledWith(
      expect.objectContaining({ to: 'bob@example.com', subject: 'Welcome!' })
    );
  });

  it('throws when email is already in use', async () => {
    await createUser({ name: 'Alice', email: 'alice@example.com' });

    await expect(
      createUser({ name: 'Alice 2', email: 'alice@example.com' })
    ).rejects.toThrow('already exists');
  });

  it('throws when required fields are missing', async () => {
    await expect(createUser({ name: 'NoEmail' })).rejects.toThrow('required');
  });

  it('does NOT send an email when creation fails', async () => {
    await expect(createUser({})).rejects.toThrow();
    expect(sendEmail).not.toHaveBeenCalled();
  });
});

describe('findUserById()', () => {
  it('returns the user when found', async () => {
    const created = await createUser({ name: 'Carol', email: 'carol@example.com' });
    const found = findUserById(created.id);

    expect(found).toEqual(created);
  });

  it('returns null for an unknown id', () => {
    expect(findUserById(9999)).toBeNull();
  });
});
