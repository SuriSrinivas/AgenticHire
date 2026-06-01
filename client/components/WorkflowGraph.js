"use client";

import "@xyflow/react/dist/style.css";
import { Background, Controls, ReactFlow } from "@xyflow/react";

const stateColor = {
  running: "#2563eb",
  success: "#16a34a",
  failed: "#dc2626",
  waiting_approval: "#ca8a04",
  pending: "#64748b"
};

const steps = ["resume_parser", "embedding_agent", "matching_agent", "shortlisting_agent", "human_approval", "interview_agent", "email_agent"];

export function WorkflowGraph({ workflow }) {
  const active = workflow?.current_state;
  const nodes = steps.map((step, index) => ({
    id: step,
    position: { x: index * 190, y: index % 2 ? 90 : 0 },
    data: { label: step.replaceAll("_", " ") },
    style: {
      border: `2px solid ${step === active ? stateColor[workflow.status] || stateColor.running : stateColor.pending}`,
      borderRadius: 8,
      padding: 10,
      width: 150,
      fontWeight: 700
    }
  }));
  const edges = steps.slice(0, -1).map((step, index) => ({
    id: `${step}-${steps[index + 1]}`,
    source: step,
    target: steps[index + 1],
    animated: steps[index + 1] === active
  }));

  return (
    <div className="h-[420px] rounded-lg border border-border bg-white">
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
