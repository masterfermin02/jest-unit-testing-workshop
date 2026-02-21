const { validateEmail, validatePassword, validateUser } = require('./userValidator');

// ─────────────────────────────────────────────
// WORKSHOP BLOCK 1 — Testing Validation Logic
// ─────────────────────────────────────────────
// Key concepts:
//   • toEqual() for object comparison
//   • Testing return shapes (not just booleans)
//   • Covering multiple failure modes
//
// Reference: exercises/exercise-1-pure-functions.md
// ─────────────────────────────────────────────

describe('validateEmail()', () => {
  it('accepts a valid email address', () => {
    // TODO
  });

  it('rejects an empty string', () => {
    // TODO
  });

  it('rejects an address without @', () => {
    // TODO
  });

  it('rejects an address without domain extension', () => {
    // TODO
  });
});

describe('validatePassword()', () => {
  it('accepts a strong password', () => {
    // TODO
  });

  it('rejects passwords shorter than 8 characters', () => {
    // TODO
  });

  it('rejects passwords with no uppercase letter', () => {
    // TODO
  });

  it('rejects passwords with no digit', () => {
    // TODO
  });

  it('rejects an empty password', () => {
    // TODO
  });
});

describe('validateUser()', () => {
  const validUser = { name: 'Jane Doe', email: 'jane@example.com', password: 'Secure123' };

  it('accepts a valid user object', () => {
    // TODO
  });

  it('collects multiple errors at once', () => {
    // TODO
  });

  it('includes a name error when name is missing', () => {
    // TODO
  });

  it('handles a null user gracefully', () => {
    // TODO
  });
});
