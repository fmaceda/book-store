import { beforeEach } from 'vitest';
import { resetUsers } from '../services/users.service.js';
import { resetbooks } from '../services/books.service.js';

beforeEach(() => {
  resetUsers();
  resetbooks();
});
