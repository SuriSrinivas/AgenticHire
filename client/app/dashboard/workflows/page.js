"use client";

import { useState } from "react";
import { Check, RotateCcw, Search, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { WorkflowGraph } from "@/components/WorkflowGraph";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { api } from "@/lib/api";

export default function WorkflowsPage() {
  const [workflowId, setWorkflowId] = useState("");
  const [data, setData] = useState(null);

  async function loadWorkflow() {
    setData(await api(`/workflow/${workflowId}`));
  }

  async function approve(approved) {
    await api("/workflow/approve", { method: "POST", body: JSON.stringify({ workflow_id: workflowId, approved }) });
    await loadWorkflow();
  }

  async function retry() {
    await api("/workflow/retry", { method: "POST", body: JSON.stringify({ workflow_id: workflowId }) });
    await loadWorkflow();
  }

  return (
    <AppShell>
      <h1 className="mb-6 text-3xl font-bold">Workflow monitoring</h1>
      <Card className="mb-4 flex flex-wrap gap-3">
        <input className="max-w-md" placeholder="Workflow ID" value={workflowId} onChange={(event) => setWorkflowId(event.target.value)} />
        <Button onClick={loadWorkflow}><Search size={18} /> Load</Button>
        <Button variant="secondary" onClick={retry}><RotateCcw size={18} /> Retry</Button>
        <Button variant="secondary" onClick={() => approve(true)}><Check size={18} /> Approve</Button>
        <Button variant="danger" onClick={() => approve(false)}><X size={18} /> Reject</Button>
      </Card>
      {data?.workflow ? (
        <div className="grid gap-4">
          <WorkflowGraph workflow={data.workflow} />
          <Card>
            <h2 className="mb-3 font-bold">Execution logs</h2>
            <div className="grid gap-2 text-sm">
              {data.logs.map((log) => (
                <div key={log._id} className="grid gap-1 rounded-md border border-border p-3 md:grid-cols-[180px_120px_1fr]">
                  <strong>{log.agent_name}</strong>
                  <span>{log.status}</span>
                  <span>{log.error?.message || "ok"}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ) : (
        <Card>Load a workflow to inspect execution order, retries, failures, and approval checkpoints.</Card>
      )}
    </AppShell>
  );
}
