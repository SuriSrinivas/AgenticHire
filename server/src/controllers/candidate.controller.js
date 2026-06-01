import { candidateUploadSchema } from "../validators/candidate.validator.js";
import * as candidateService from "../services/candidate.service.js";
import { fail, ok } from "../utils/apiResponse.js";

export async function uploadCandidate(req, res) {
  const payload = candidateUploadSchema.parse(req.body);
  ok(res, await candidateService.createCandidateApplication(payload, req.file), 201);
}

export async function listCandidates(req, res) {
  ok(res, await candidateService.listCandidates());
}

export async function getCandidate(req, res) {
  const candidate = await candidateService.getCandidate(req.params.id);
  if (!candidate) return fail(res, "Candidate not found", 404);
  ok(res, candidate);
}
