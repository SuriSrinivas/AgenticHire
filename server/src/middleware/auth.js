import jwt from "jsonwebtoken";
import { fail } from "../utils/apiResponse.js";
import { User } from "../models/User.js";
import { findUserById, isDbConnected } from "../services/devMemoryStore.js";

export async function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return fail(res, "Authentication required", 401);

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev-secret");
    const user = isDbConnected() ? await User.findById(payload.id).select("-password") : findUserById(payload.id);
    if (!user) return fail(res, "Authentication required", 401);
    req.user = user;
    next();
  } catch (error) {
    return fail(res, "Invalid token", 401);
  }
}
