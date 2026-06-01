import { WorkflowLog } from "../models/WorkflowLog.js";

export function logWorkflow(workflowId, agentName, payload) {
  return WorkflowLog.create({
    workflow_id: workflowId,
    agent_name: agentName,
    ...payload
  });
}
