import * as authService from "../services/auth.service.js";
import { ok } from "../utils/apiResponse.js";

export async function signup(req, res) {
  ok(res, await authService.signup(req.body), 201);
}

export async function login(req, res) {
  ok(res, await authService.login(req.body));
}

export async function me(req, res) {
  ok(res, { user: req.user });
}
