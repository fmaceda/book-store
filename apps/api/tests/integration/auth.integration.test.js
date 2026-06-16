import request from 'supertest';
import { describe, test, expect, beforeEach } from 'vitest';
import app from '../../app.js';
import { resetUsers } from '../../services/users.service.js';

const BASE = '/api/v1/auth';
const USER = { name: 'Integration User', email: 'int@test.com', password: 'pass123' };

describe('Auth API (Integration)', () => {

  beforeEach(() => {
    resetUsers();
  });

  describe('POST /auth/register', () => {

    test('creates a user and returns 201 without exposing the password', async () => {
      const res = await request(app).post(`${BASE}/register`).send(USER);

      expect(res.status).toBe(201);
      expect(res.body.email).toBe(USER.email);
      expect(res.body.name).toBe(USER.name);
      expect(res.body.password).toBeUndefined();
    });

    test('returns 400 if email is already registered', async () => {
      await request(app).post(`${BASE}/register`).send(USER);

      const res = await request(app).post(`${BASE}/register`).send(USER);

      expect(res.status).toBe(400);
      expect(res.body.message).toBeDefined();
    });

  });

  describe('POST /auth/login', () => {

    test('returns accessToken and refreshToken on valid credentials', async () => {
      await request(app).post(`${BASE}/register`).send(USER);

      const res = await request(app)
        .post(`${BASE}/login`)
        .send({ email: USER.email, password: USER.password });

      expect(res.status).toBe(200);
      expect(res.body.accessToken).toBeDefined();
      expect(res.body.refreshToken).toBeDefined();
    });

    test('returns 401 for wrong password', async () => {
      await request(app).post(`${BASE}/register`).send(USER);

      const res = await request(app)
        .post(`${BASE}/login`)
        .send({ email: USER.email, password: 'wrongpassword' });

      expect(res.status).toBe(401);
    });

    test('returns 401 for unknown email', async () => {
      const res = await request(app)
        .post(`${BASE}/login`)
        .send({ email: 'nobody@no.com', password: '123' });

      expect(res.status).toBe(401);
    });

  });

  describe('GET /auth/me', () => {

    test('returns the user profile with a valid token', async () => {
      await request(app).post(`${BASE}/register`).send(USER);
      const { body: { accessToken } } = await request(app)
        .post(`${BASE}/login`)
        .send({ email: USER.email, password: USER.password });

      const res = await request(app)
        .get(`${BASE}/me`)
        .set('Authorization', `Bearer ${accessToken}`);

      expect(res.status).toBe(200);
    });

    test('returns 401 without a token', async () => {
      const res = await request(app).get(`${BASE}/me`);

      expect(res.status).toBe(401);
    });

    test('returns 403 with an invalid token', async () => {
      const res = await request(app)
        .get(`${BASE}/me`)
        .set('Authorization', 'Bearer bad.token.here');

      expect(res.status).toBe(403);
    });

  });

  describe('POST /auth/refresh', () => {

    test('returns new tokens given a valid refresh token', async () => {
      await request(app).post(`${BASE}/register`).send(USER);
      const { body: { refreshToken } } = await request(app)
        .post(`${BASE}/login`)
        .send({ email: USER.email, password: USER.password });

      const res = await request(app)
        .post(`${BASE}/refresh`)
        .send({ refreshToken });

      expect(res.status).toBe(200);
      expect(res.body.accessToken).toBeDefined();
      expect(res.body.refreshToken).toBeDefined();
    });

    test('returns 403 with an invalid refresh token', async () => {
      const res = await request(app)
        .post(`${BASE}/refresh`)
        .send({ refreshToken: 'bad.token.here' });

      expect(res.status).toBe(403);
    });

  });

});
