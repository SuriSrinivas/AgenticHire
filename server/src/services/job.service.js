import { Job } from "../models/Job.js";
import { createJob as createDevJob, findJobById, isDbConnected, listJobs as listDevJobs, updateJob as updateDevJob } from "./devMemoryStore.js";

export function createJob(payload, userId) {
  if (!isDbConnected()) return createDevJob(payload, userId);
  return Job.create({ ...payload, created_by: userId });
}

export function listJobs() {
  if (!isDbConnected()) return listDevJobs();
  return Job.find().sort({ created_at: -1 });
}

export function getJob(id) {
  if (!isDbConnected()) return findJobById(id);
  return Job.findById(id);
}

export function updateJob(id, payload) {
  if (!isDbConnected()) return updateDevJob(id, payload);
  return Job.findByIdAndUpdate(id, payload, { new: true });
}
