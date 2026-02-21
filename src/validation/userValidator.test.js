const { validateEmail, validatePassword, validateUser } = require('./userValidator');

// ─────────────────────────────────────────────
// WORKSHOP BLOCK 1 — Testing Validation Logic
// ─────────────────────────────────────────────
// Key concepts:
//   • toEqual() for object comparison
//   • Testing return shapes (not just booleans)
//   • Covering multiple failure modes
// ─────────────────────────────────────────────

describe('validateEmail()', () => {
  it('accepts a valid email address', () => {
    expect(validateEmail('user@example.com')).toEqual({ valid: true });
  });

  it('rejects an empty string', () => {
    expect(validateEmail('')).toEqual({ valid: false, error: 'Email is required' });
  });

  it('rejects an address without @', () => {
    const result = validateEmail('notanemail.com');
    expect(result.valid).toBe(false);
    expect(result.error).toMatch(/invalid/i);
  });

  it('rejects an address without domain extension', () => {
    expect(validateEmail('user@domain')).toEqual({
      valid: false,
      error: 'Email format is invalid',
    });
  });
});

describe('validatePassword()', () => {
  it('accepts a strong password', () => {
    expect(validatePassword('Secure123')).toEqual({ valid: true });
  });

  it('rejects passwords shorter than 8 characters', () => {
    expect(validatePassword('Ab1')).toEqual({
      valid: false,
      error: 'Password must be at least 8 characters',
    });
  });

  it('rejects passwords with no uppercase letter', () => {
    const result = validatePassword('lowercase1');
    expect(result.valid).toBe(false);
    expect(result.error).toMatch(/uppercase/i);
  });

  it('rejects passwords with no digit', () => {
    const result = validatePassword('NoDigitsHere');
    expect(result.valid).toBe(false);
    expect(result.error).toMatch(/digit/i);
  });

  it('rejects an empty password', () => {
    expect(validatePassword('')).toEqual({ valid: false, error: 'Password is required' });
  });
});

describe('validateUser()', () => {
  const validUser = { name: 'Jane Doe', email: 'jane@example.com', password: 'Secure123' };

  it('accepts a valid user object', () => {
    expect(validateUser(validUser)).toEqual({ valid: true, errors: [] });
  });

  it('collects multiple errors at once', () => {
    const result = validateUser({ name: '', email: 'bad', password: 'weak' });
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(1);
  });

  it('includes a name error when name is missing', () => {
    const result = validateUser({ ...validUser, name: '' });
    expect(result.errors).toContain('Name is required');
  });

  it('handles a null user gracefully', () => {
    const result = validateUser(null);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});
