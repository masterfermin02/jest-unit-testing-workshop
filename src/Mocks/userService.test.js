
test('should send welcome email on register', async () => {
  const mockEmailClient = {
    sendWelcomeEmail: jest.fn().mockResolvedValue(true)
  };

  const service = new UserService(mockEmailClient);

  await service.register({ email: 'test@mail.com' });

  expect(mockEmailClient.sendWelcomeEmail).toHaveBeenCalledWith('test@mail.com');
});
