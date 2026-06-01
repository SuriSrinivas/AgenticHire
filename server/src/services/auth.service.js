import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { createUser, findUserByEmail, isDbConnected } from "./devMemoryStore.js";

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "dev-secret", { expiresIn: "7d" });
}

export async function signup(payload) {
  const existing = isDbConnected() ? await User.findOne({ email: payload.email }) : findUserByEmail(payload.email);
  if (existing) {
    const error = new Error("Email already registered");
    error.status = 409;
    throw error;
  }
  const password = await bcrypt.hash(payload.password, 12);
  const user = isDbConnected() ? await User.create({ ...payload, password }) : createUser({ ...payload, password });
  return { token: signToken(user), user: sanitizeUser(user) };
}

export async function login({ email, password }) {
  const user = isDbConnected() ? await User.findOne({ email }) : findUserByEmail(email);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }
  return { token: signToken(user), user: sanitizeUser(user) };
}

export function sanitizeUser(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role, created_at: user.created_at };
}
