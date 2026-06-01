import mongoose from "mongoose";

const users = [];
const jobs = [];

function createDevId() {
  return new mongoose.Types.ObjectId().toString();
}

export function isDbConnected() {
  return globalThis.__mongooseReady === true;
}

export function setDbConnected(value) {
  globalThis.__mongooseReady = value;
}

export function findUserByEmail(email) {
  return users.find((user) => user.email === email.toLowerCase()) || null;
}

export function findUserById(id) {
  return users.find((user) => user._id === id) || null;
}

export function createUser(payload) {
  const user = {
    ...payload,
    _id: createDevId(),
    email: payload.email.toLowerCase(),
    created_at: new Date()
  };
  users.push(user);
  return user;
}

export function createJob(payload, userId) {
  const now = new Date();
  const job = {
    ...payload,
    _id: createDevId(),
    created_by: userId,
    created_at: now,
    updated_at: now
  };
  jobs.push(job);
  return job;
}

export function listJobs() {
  return [...jobs].sort((a, b) => b.created_at - a.created_at);
}

export function findJobById(id) {
  return jobs.find((job) => job._id === id) || null;
}

export function updateJob(id, payload) {
  const job = findJobById(id);
  if (!job) return null;
  Object.assign(job, payload, { updated_at: new Date() });
  return job;
}
