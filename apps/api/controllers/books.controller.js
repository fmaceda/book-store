import * as booksService from "../services/books.service.js";
import asyncHandler from '../utils/asyncHandler.js';

// [GET] /books
export const getAll = asyncHandler(async (req, res) => {
  const books = await booksService.getAll();
  res.json({ success: true, data: books });
});

// [GET] /books/:id
export const getById = asyncHandler(async (req, res) => {
  const book = await booksService.getById(req.params.id);

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json({ success: true, data: book });
});

// [POST] /books
export const create = asyncHandler(async (req, res) => {
  const book = await booksService.create(req.body);

  res.status(201).json({ success: true, data: book });
});

// [PUT] /books/:id
export const update = asyncHandler(async (req, res) => {
  const updated = await booksService.update(req.params.id, req.body);

  if (!updated) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json({ success: true, data: updated });
});

// [DELETE] /books/:id
export const remove = asyncHandler(async (req, res) => {
  const deleted = await booksService.remove(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json({ success: true, message: "Book deleted" });
});
