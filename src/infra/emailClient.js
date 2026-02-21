/**
 * Email client — thin wrapper around an imaginary email API.
 *
 * This module is intentionally kept simple so it can be
 * mocked in service-layer tests without hitting a real provider.
 *
 * In exercises, students will replace this with jest.mock().
 */

/**
 * Sends an email message.
 * @param {{ to: string, subject: string, body: string }} options
 * @returns {Promise<{ messageId: string }>}
 */
async function sendEmail({ to, subject, body }) {
  if (!to || !subject || !body) {
    throw new Error('Missing required email fields: to, subject, body');
  }

  // Simulate network latency in a real integration
  // In tests this function should always be mocked.
  const messageId = `msg_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  console.log(`[EmailClient] Sending to ${to}: "${subject}"`);

  return { messageId };
}

module.exports = { sendEmail };
