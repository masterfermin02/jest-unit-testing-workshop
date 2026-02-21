/**
 * User input validation utilities.
 * Each function returns a result object so callers can
 * inspect both validity and the reason for failure.
 */

/**
 * @typedef {{ valid: boolean, error?: string }} ValidationResult
 */

/**
 * Validates an email address.
 * @param {string} email
 * @returns {ValidationResult}
 */
function validateEmail(email) {
  if (typeof email !== 'string' || email.trim() === '') {
    return { valid: false, error: 'Email is required' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Email format is invalid' };
  }
  return { valid: true };
}

/**
 * Validates a password.
 * Rules: min 8 chars, at least one uppercase, one digit.
 * @param {string} password
 * @returns {ValidationResult}
 */
function validatePassword(password) {
  if (typeof password !== 'string' || password.length === 0) {
    return { valid: false, error: 'Password is required' };
  }
  if (password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters' };
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, error: 'Password must contain at least one uppercase letter' };
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, error: 'Password must contain at least one digit' };
  }
  return { valid: true };
}

/**
 * Validates a full user registration payload.
 * @param {{ name: string, email: string, password: string }} user
 * @returns {{ valid: boolean, errors: string[] }}
 */
function validateUser(user) {
  const errors = [];

  if (!user || typeof user.name !== 'string' || user.name.trim() === '') {
    errors.push('Name is required');
  }

  const emailResult = validateEmail(user?.email);
  if (!emailResult.valid) errors.push(emailResult.error);

  const passwordResult = validatePassword(user?.password);
  if (!passwordResult.valid) errors.push(passwordResult.error);

  return { valid: errors.length === 0, errors };
}

module.exports = { validateEmail, validatePassword, validateUser };
