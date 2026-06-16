import * as usersService from "../services/users.service.js";
import asyncHandler from '../utils/asyncHandler.js';

// [GET] /users
export const getAll = asyncHandler(async (req, res) => {
  const users = await usersService.getAll();
  res.json({ success: true, data: users });
});

// [GET] /users/:id
export const getById = asyncHandler(async (req, res) => {
  const user = await usersService.getById(req.params.id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json({ success: true, data: user });
});

// [POST] /users
export const create = asyncHandler(async (req, res) => {
  const user = await usersService.create(req.body);

  res.status(201).json({ success: true, data: user });
});

// [PUT] /users/:id
export const update = asyncHandler(async (req, res) => {
  const updated = await usersService.update(req.params.id, req.body);

  if (!updated) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json({ success: true, data: updated });
});

// [DELETE] /users/:id
export const remove = asyncHandler(async (req, res) => {
  const deleted = await usersService.remove(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json({ success: true, message: "User deleted" });
});
