import { Candidate } from "../models/Candidate.js";
import { startHiringWorkflow } from "../workflows/hiring.workflow.js";

export async function createCandidateApplication(payload, file) {
  if (!file) throw new Error("Resume PDF is required");
  const candidate = await Candidate.create({
    ...payload,
    resume_url: file.path
  });
  const workflow = await startHiringWorkflow({ candidateId: candidate._id, jobId: payload.job_id });
  return { candidate, workflow };
}

export function listCandidates() {
  return Candidate.find().populate("job_id").sort({ created_at: -1 });
}

export function getCandidate(id) {
  return Candidate.findById(id).populate("job_id");
}
