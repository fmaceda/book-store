import { v4 as uuidv4 } from "uuid";

let books = [];

export function resetbooks() {
  books = [];
}

// Get All books
export async function getAll() {
  return books;
}

// Get Book by ID
export async function getById(id) {
  return books.find((u) => u.id === id);
}

// Create Book
export async function create(data) {
  const book = {
    id: uuidv4(),
    ...data,
  };

  books.push(book);
  return book;
}

// Update Book
export async function update(id, data) {
  const bookIdx = books.findIndex((u) => u.id === id);

  if (bookIdx === -1) {
    return null;
  }

  books[bookIdx] = { ...books[bookIdx], ...data };
  return books[bookIdx];
}

// Delete Book
export async function remove(id) {
  const bookIdx = books.findIndex((u) => u.id === id);

  if (bookIdx === -1) {
    return null;
  }

  const removed = books.splice(bookIdx, 1);
  return removed[0];
}
