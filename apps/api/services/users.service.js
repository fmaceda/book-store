import { v4 as uuidv4 } from "uuid";

let users = [];

export function resetUsers() {
  users = [];
}

// Get All users
export async function getAll() {
  return users;
}

// Get User by ID
export async function getById(id) {
  return users.find((u) => u.id === id);
}

// Get User by Email
export async function getByEmail(email) {
  return users.find((u) => u.email === email);
}

// Create User
export async function create(data) {
  const user = {
    id: uuidv4(),
    ...data,
  };

  users.push(user);
  return user;
}

// Update User
export async function update(id, data) {
  const userIdx = users.findIndex((u) => u.id === id);

  if (userIdx === -1) {
    return null;
  }

  users[userIdx] = { ...users[userIdx], ...data };
  return users[userIdx];
}

// Delete User
export async function remove(id) {
  const userIdx = users.findIndex((u) => u.id === id);

  if (userIdx === -1) {
    return null;
  }

  const removed = users.splice(userIdx, 1);
  return removed[0];
}
