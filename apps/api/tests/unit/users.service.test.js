import { describe, test, expect, beforeEach } from 'vitest';
import * as usersService from '../../services/users.service.js';

describe('User Service', () => {

  beforeEach(() => {
    usersService.resetUsers();
  });

  test('should create user', async () => {
    const user = await usersService.create({
      name: 'Test',
      age: 20
    });

    expect(user.id).toBeDefined();
    expect(user.name).toBe('Test');
  });

  test('should get all users', async () => {
    await usersService.create({ name: 'A', age: 10 });

    const users = await usersService.getAll();

    expect(users.length).toBe(1);
  });

});
