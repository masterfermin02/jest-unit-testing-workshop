const mockGateway = {
  charge: jest.fn()
};

mockGateway.charge.mockResolvedValue({ status: 'approved' });
