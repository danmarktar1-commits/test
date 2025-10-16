import crypto from 'crypto';

type UserRecord = {
  id: string;
  email: string;
  password: string;
  name: string;
};

export type AuthenticatedUser = {
  id: string;
  email: string;
  name: string;
};

export type LoginResponse = {
  token: string;
  user: AuthenticatedUser;
};

export class AuthService {
  private readonly users: UserRecord[] = [
    {
      id: 'user-1',
      email: 'founder@example.com',
      password: 'password123',
      name: 'Founding Operator'
    }
  ];

  private activeTokens = new Map<string, AuthenticatedUser>();

  login(email: string, password: string): LoginResponse {
    const normalizedEmail = email.trim().toLowerCase();
    const user = this.users.find(
      (candidate) => candidate.email.toLowerCase() === normalizedEmail
    );

    if (!user || user.password !== password) {
      throw new Error('Invalid credentials');
    }

    const token = this.generateToken();
    const userProfile: AuthenticatedUser = {
      id: user.id,
      email: user.email,
      name: user.name
    };
    this.activeTokens.set(token, userProfile);

    return { token, user: userProfile };
  }

  verifyToken(token: string | undefined): AuthenticatedUser {
    if (!token) {
      throw new Error('Missing token');
    }

    const user = this.activeTokens.get(token);
    if (!user) {
      throw new Error('Invalid session token');
    }

    return user;
  }

  private generateToken(): string {
    return crypto.randomBytes(16).toString('hex');
  }
}
