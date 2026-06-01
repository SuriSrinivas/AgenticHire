import { resumeParserAgent } from "../agents/resumeParser.agent.js";
import { embeddingAgent } from "../agents/embedding.agent.js";
import { matchingAgent } from "../agents/matching.agent.js";
import { shortlistingAgent } from "../agents/shortlisting.agent.js";
import { interviewAgent } from "../agents/interview.agent.js";
import { emailAgent } from "../agents/email.agent.js";
import { Candidate } from "../models/Candidate.js";
import { Job } from "../models/Job.js";
import { Workflow } from "../models/Workflow.js";
import { loadHiringSpec, loadRetryPolicy, loadWorkflowSpec } from "../utils/specLoader.js";
import { logWorkflow } from "../services/workflowLog.service.js";

const agents = {
  resume_parser: resumeParserAgent,
  embedding_agent: embeddingAgent,
  matching_agent: matchingAgent,
  shortlisting_agent: shortlistingAgent,
  interview_agent: interviewAgent,
  email_agent: emailAgent
};

export async function startHiringWorkflow({ candidateId, jobId }) {
  const job = await Job.findById(jobId);
  const candidate = await Candidate.findById(candidateId);
  if (!job || !candidate) throw new Error("Job or candidate not found");

  const workflow = await Workflow.create({ candidate_id: candidateId, job_id: jobId });
  await runWorkflow(workflow._id);
  return Workflow.findById(workflow._id);
}

export async function runWorkflow(workflowId) {
  const workflow = await Workflow.findById(workflowId);
  const job = await Job.findById(workflow.job_id);
  const candidate = await Candidate.findById(workflow.candidate_id);
  const workflowSpec = loadWorkflowSpec(job.workflow_spec_id);
  const hiringSpec = { ...loadHiringSpec(job.hiring_spec_id), min_experience: job.min_experience };
  const retryPolicy = loadRetryPolicy();
  const state = workflow.state || {};

  for (const step of workflowSpec.workflow) {
    workflow.current_state = step;
    workflow.status = step === "human_approval" ? "waiting_approval" : "running";
    await workflow.save();

    if (step === "human_approval") return workflow;

    const result = await executeWithRetry({
      workflow,
      step,
      retryPolicy,
      input: { candidate, job, hiringSpec, state }
    });

    state[step] = result.data;
    if (step === "resume_parser") {
      state.parsedResume = result.data;
      await Candidate.findByIdAndUpdate(candidate._id, { parsed_resume_json: result.data });
    }
    if (step === "embedding_agent") state.ragContext = result.context || [];
    if (step === "matching_agent") {
      state.matchResult = result.data;
      await Candidate.findByIdAndUpdate(candidate._id, { match_score: result.data.match_score });
    }
    if (step === "shortlisting_agent") {
      state.decision = result.data;
      await Candidate.findByIdAndUpdate(candidate._id, { status: result.data.status });
    }

    workflow.state = state;
    await workflow.save();
  }

  workflow.status = "completed";
  await workflow.save();
  return workflow;
}

export async function approveWorkflow(workflowId, approved) {
  const workflow = await Workflow.findById(workflowId);
  if (!workflow) throw new Error("Workflow not found");
  const job = await Job.findById(workflow.job_id);
  const candidate = await Candidate.findById(workflow.candidate_id);
  const hiringSpec = { ...loadHiringSpec(job.hiring_spec_id), min_experience: job.min_experience };
  const state = workflow.state || {};

  if (!approved) {
    state.decision = { ...(state.decision || {}), status: "rejected_by_recruiter" };
    await Candidate.findByIdAndUpdate(candidate._id, { status: "rejected_by_recruiter" });
  } else {
    state.interview_agent = (await interviewAgent({ hiringSpec, candidate, job, decision: state.decision })).data;
    state.email_agent = (await emailAgent({ hiringSpec, candidate, job, decision: state.decision || { status: "shortlisted" } })).data;
    await Candidate.findByIdAndUpdate(candidate._id, { status: "interview_email_prepared" });
  }

  workflow.state = state;
  workflow.current_state = approved ? "email_agent" : "human_approval";
  workflow.status = "completed";
  await workflow.save();
  return workflow;
}

async function executeWithRetry({ workflow, step, retryPolicy, input }) {
  const attemptCount = workflow.retries.get(step) || 0;
  try {
    await logWorkflow(workflow._id, step, { input, status: "running" });
    const result = await agents[step]({
      candidate: input.candidate,
      job: input.job,
      hiringSpec: input.hiringSpec,
      parsedResume: input.state.parsedResume,
      ragContext: input.state.ragContext || [],
      matchResult: input.state.matchResult,
      decision: input.state.decision
    });
    await logWorkflow(workflow._id, step, { input, output: result, status: "success" });
    return result;
  } catch (error) {
    workflow.retries.set(step, attemptCount + 1);
    await logWorkflow(workflow._id, step, {
      input,
      status: "failed",
      error: { message: error.message, stack: error.stack, timestamp: new Date().toISOString() }
    });
    await workflow.save();
    if (attemptCount + 1 < retryPolicy.max_retries) {
      return executeWithRetry({ workflow, step, retryPolicy, input });
    }
    workflow.status = "failed";
    await workflow.save();
    throw error;
  }
}
