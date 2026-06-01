import { fail } from "../utils/apiResponse.js";

export function errorHandler(error, req, res, next) {
  console.error(error);
  if (error.name === "ZodError") {
    return fail(res, "Invalid request schema", 422, error.flatten());
  }
  return fail(res, error.message || "Internal server error", error.status || 500);
}
