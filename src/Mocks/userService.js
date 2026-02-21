class UserService {
  constructor(emailClient) {
    this.emailClient = emailClient;
  }

  async register(user) {
    await this.emailClient.sendWelcomeEmail(user.email);
    return { success: true };
  }
}

module.exports = UserService;
