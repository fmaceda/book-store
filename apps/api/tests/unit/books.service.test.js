import { describe, test, expect, beforeEach } from 'vitest';
import * as booksService from '../../services/books.service.js';

describe('Books Service', () => {

  beforeEach(() => {
    booksService.resetbooks();
  });

  test('getAll returns empty array initially', async () => {
    const books = await booksService.getAll();

    expect(books).toEqual([]);
  });

  test('create adds a book with a generated id', async () => {
    const book = await booksService.create({ title: 'Clean Code', author: 'Robert Martin' });

    expect(book.id).toBeDefined();
    expect(book.title).toBe('Clean Code');
    expect(book.author).toBe('Robert Martin');
  });

  test('getAll returns all created books', async () => {
    await booksService.create({ title: 'Book A', author: 'Author A' });
    await booksService.create({ title: 'Book B', author: 'Author B' });

    const books = await booksService.getAll();

    expect(books.length).toBe(2);
  });

  test('getById returns the matching book', async () => {
    const created = await booksService.create({ title: 'Find Me', author: 'Author' });

    const found = await booksService.getById(created.id);

    expect(found).toBeDefined();
    expect(found.id).toBe(created.id);
    expect(found.title).toBe('Find Me');
  });

  test('getById returns undefined for unknown id', async () => {
    const found = await booksService.getById('nonexistent-id');

    expect(found).toBeUndefined();
  });

  test('update modifies only the provided fields', async () => {
    const book = await booksService.create({ title: 'Original', author: 'Author' });

    const updated = await booksService.update(book.id, { title: 'Updated' });

    expect(updated.title).toBe('Updated');
    expect(updated.author).toBe('Author');
  });

  test('update returns null for unknown id', async () => {
    const result = await booksService.update('nonexistent-id', { title: 'X' });

    expect(result).toBeNull();
  });

  test('remove deletes the book and returns it', async () => {
    const book = await booksService.create({ title: 'Delete Me', author: 'Author' });

    const deleted = await booksService.remove(book.id);

    expect(deleted.id).toBe(book.id);

    const all = await booksService.getAll();
    expect(all.length).toBe(0);
  });

  test('remove returns null for unknown id', async () => {
    const result = await booksService.remove('nonexistent-id');

    expect(result).toBeNull();
  });

});
