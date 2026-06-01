import { Workflow } from "../models/Workflow.js";
import { WorkflowLog } from "../models/WorkflowLog.js";
import { approveWorkflow, runWorkflow, startHiringWorkflow } from "../workflows/hiring.workflow.js";
import { fail, ok } from "../utils/apiResponse.js";

export async function startWorkflow(req, res) {
  ok(res, await startHiringWorkflow({ candidateId: req.body.candidate_id, jobId: req.body.job_id }), 201);
}

export async function retryWorkflow(req, res) {
  ok(res, await runWorkflow(req.body.workflow_id));
}

export async function approve(req, res) {
  ok(res, await approveWorkflow(req.body.workflow_id, req.body.approved));
}

export async function getWorkflow(req, res) {
  const workflow = await Workflow.findById(req.params.id);
  if (!workflow) return fail(res, "Workflow not found", 404);
  const logs = await WorkflowLog.find({ workflow_id: workflow._id }).sort({ created_at: 1 });
  ok(res, { workflow, logs });
}
