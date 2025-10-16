import { describe, expect, it } from 'vitest';
import { AuthService } from '../src/services/authService';

describe('AuthService', () => {
  it('authenticates known users', () => {
    const service = new AuthService();
    const result = service.login('founder@example.com', 'password123');

    expect(result.user).toMatchObject({
      email: 'founder@example.com',
      name: 'Founding Operator'
    });
    expect(result.token).toHaveLength(32);
  });

  it('rejects invalid credentials', () => {
    const service = new AuthService();
    expect(() => service.login('founder@example.com', 'wrong')).toThrow('Invalid credentials');
  });

  it('verifies active tokens', () => {
    const service = new AuthService();
    const { token, user } = service.login('founder@example.com', 'password123');
    const verified = service.verifyToken(token);

    expect(verified).toEqual(user);
  });

  it('rejects unknown tokens', () => {
    const service = new AuthService();
    expect(() => service.verifyToken('nope')).toThrow('Invalid session token');
  });
});
