import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export const hash = (password) => {
  return bcrypt.hash(password, SALT_ROUNDS);
};

export const compare = (password, hash) => {
  return bcrypt.compare(password, hash);
};
