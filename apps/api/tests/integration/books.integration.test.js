import request from 'supertest';
import { describe, test, expect, beforeEach } from 'vitest';
import app from '../../app.js';
import { resetUsers } from '../../services/users.service.js';
import { resetbooks } from '../../services/books.service.js';

const AUTH_BASE  = '/api/v1/auth';
const BOOKS_BASE = '/api/v1/books';

const USER = { name: 'Books User', email: 'books@test.com', password: 'pass123' };
const BOOK = { title: 'Clean Code', author: 'Robert Martin', year: 2008 };

async function getToken() {
  await request(app).post(`${AUTH_BASE}/register`).send(USER);
  const res = await request(app)
    .post(`${AUTH_BASE}/login`)
    .send({ email: USER.email, password: USER.password });
  return res.body.accessToken;
}

describe('Books API (Integration)', () => {

  let token;

  beforeEach(async () => {
    resetUsers();
    resetbooks();
    token = await getToken();
  });

  describe('GET /books', () => {

    test('returns an empty list initially', async () => {
      const res = await request(app)
        .get(BOOKS_BASE)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toEqual([]);
    });

    test('returns 401 without a token', async () => {
      const res = await request(app).get(BOOKS_BASE);

      expect(res.status).toBe(401);
    });

  });

  describe('POST /books', () => {

    test('creates a book and returns 201 with the created data', async () => {
      const res = await request(app)
        .post(BOOKS_BASE)
        .set('Authorization', `Bearer ${token}`)
        .send(BOOK);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.id).toBeDefined();
      expect(res.body.data.title).toBe(BOOK.title);
      expect(res.body.data.author).toBe(BOOK.author);
    });

    test('returns 401 without a token', async () => {
      const res = await request(app).post(BOOKS_BASE).send(BOOK);

      expect(res.status).toBe(401);
    });

  });

  describe('GET /books/:id', () => {

    test('returns the book by id', async () => {
      const { body: { data: created } } = await request(app)
        .post(BOOKS_BASE)
        .set('Authorization', `Bearer ${token}`)
        .send(BOOK);

      const res = await request(app)
        .get(`${BOOKS_BASE}/${created.id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.data.id).toBe(created.id);
      expect(res.body.data.title).toBe(BOOK.title);
    });

    test('returns 404 for an unknown id', async () => {
      const res = await request(app)
        .get(`${BOOKS_BASE}/nonexistent-id`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(404);
    });

  });

  describe('PUT /books/:id', () => {

    test('updates the book and returns the updated data', async () => {
      const { body: { data: created } } = await request(app)
        .post(BOOKS_BASE)
        .set('Authorization', `Bearer ${token}`)
        .send(BOOK);

      const res = await request(app)
        .put(`${BOOKS_BASE}/${created.id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'Refactoring' });

      expect(res.status).toBe(200);
      expect(res.body.data.title).toBe('Refactoring');
      expect(res.body.data.author).toBe(BOOK.author);
    });

    test('returns 404 for an unknown id', async () => {
      const res = await request(app)
        .put(`${BOOKS_BASE}/nonexistent-id`)
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'X' });

      expect(res.status).toBe(404);
    });

    test('returns 401 without a token', async () => {
      const res = await request(app)
        .put(`${BOOKS_BASE}/some-id`)
        .send({ title: 'X' });

      expect(res.status).toBe(401);
    });

  });

  describe('DELETE /books/:id', () => {

    test('deletes the book and returns success', async () => {
      const { body: { data: created } } = await request(app)
        .post(BOOKS_BASE)
        .set('Authorization', `Bearer ${token}`)
        .send(BOOK);

      const res = await request(app)
        .delete(`${BOOKS_BASE}/${created.id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });

    test('the book is no longer returned after deletion', async () => {
      const { body: { data: created } } = await request(app)
        .post(BOOKS_BASE)
        .set('Authorization', `Bearer ${token}`)
        .send(BOOK);

      await request(app)
        .delete(`${BOOKS_BASE}/${created.id}`)
        .set('Authorization', `Bearer ${token}`);

      const res = await request(app)
        .get(`${BOOKS_BASE}/${created.id}`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(404);
    });

    test('returns 404 for an unknown id', async () => {
      const res = await request(app)
        .delete(`${BOOKS_BASE}/nonexistent-id`)
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(404);
    });

    test('returns 401 without a token', async () => {
      const res = await request(app).delete(`${BOOKS_BASE}/some-id`);

      expect(res.status).toBe(401);
    });

  });

});
