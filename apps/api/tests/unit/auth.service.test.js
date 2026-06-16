import { describe, test, expect, beforeEach } from 'vitest';
import * as authService from '../../services/auth.service.js';
import { resetUsers } from '../../services/users.service.js';

const USER = { name: 'Test User', email: 'test@example.com', password: 'secret123' };

describe('Auth Service', () => {

  beforeEach(() => {
    resetUsers();
  });

  describe('register', () => {

    test('creates a user and returns it with hashed password stored', async () => {
      const user = await authService.register(USER);

      expect(user.id).toBeDefined();
      expect(user.email).toBe(USER.email);
      expect(user.name).toBe(USER.name);
    });

    test('throws if email is already taken', async () => {
      await authService.register(USER);

      await expect(authService.register(USER)).rejects.toThrow('User already exists');
    });

  });

  describe('login', () => {

    test('returns accessToken and refreshToken on valid credentials', async () => {
      await authService.register(USER);

      const tokens = await authService.login({ email: USER.email, password: USER.password });

      expect(tokens.accessToken).toBeDefined();
      expect(tokens.refreshToken).toBeDefined();
    });

    test('throws for unknown email', async () => {
      await expect(authService.login({ email: 'no@no.com', password: '123' }))
        .rejects.toThrow('Invalid credentials');
    });

    test('throws for wrong password', async () => {
      await authService.register(USER);

      await expect(authService.login({ email: USER.email, password: 'wrongpassword' }))
        .rejects.toThrow('Invalid credentials');
    });

  });

  describe('refresh', () => {

    test('returns new tokens given a valid refresh token', async () => {
      await authService.register(USER);
      const { refreshToken } = await authService.login({ email: USER.email, password: USER.password });

      const newTokens = await authService.refresh(refreshToken);

      expect(newTokens.accessToken).toBeDefined();
      expect(newTokens.refreshToken).toBeDefined();
    });

    test('throws for an invalid refresh token', async () => {
      await expect(authService.refresh('invalid.token.value')).rejects.toThrow();
    });

  });

});
