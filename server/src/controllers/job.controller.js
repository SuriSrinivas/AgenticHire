import * as jobService from "../services/job.service.js";
import { fail, ok } from "../utils/apiResponse.js";

export async function createJob(req, res) {
  ok(res, await jobService.createJob(req.body, req.user?._id), 201);
}

export async function listJobs(req, res) {
  ok(res, await jobService.listJobs());
}

export async function getJob(req, res) {
  const job = await jobService.getJob(req.params.id);
  if (!job) return fail(res, "Job not found", 404);
  ok(res, job);
}

export async function updateJob(req, res) {
  const job = await jobService.updateJob(req.params.id, req.body);
  if (!job) return fail(res, "Job not found", 404);
  ok(res, job);
}
