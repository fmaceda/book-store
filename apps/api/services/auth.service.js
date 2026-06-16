import * as usersService from "../services/users.service.js";
import * as passwordUtils from "../utils/password.js";
import * as jwtUtils from "../utils/jwt.js";

export const register = async (user) => {
  const existing = await usersService.getByEmail(user.email);
  if (existing) {
    throw new Error("User already exists");
  }

  const hashed = await passwordUtils.hash(user.password);

  const user_secure = { ...user, password: hashed };

  const user_store = await usersService.create(user_secure);

  return user_store;
};

export const login = async ({ email, password }) => {
  const user = await usersService.getByEmail(email);
  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isValid = await passwordUtils.compare(password, user.password);
  if (!isValid) {
    throw new Error("Invalid credentials");
  }

  return jwtUtils.generateTokens(user);
};

export const refresh = async (refreshToken) => {
  const payload = jwtUtils.verifyRefreshToken(refreshToken);
  return jwtUtils.generateTokens(payload);
};
