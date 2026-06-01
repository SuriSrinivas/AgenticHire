import mongoose from "mongoose";

const workflowSchema = new mongoose.Schema(
  {
    candidate_id: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate", required: true },
    job_id: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    current_state: { type: String, default: "resume_parser" },
    status: { type: String, enum: ["running", "waiting_approval", "completed", "failed"], default: "running" },
    retries: { type: Map, of: Number, default: {} },
    state: { type: mongoose.Schema.Types.Mixed, default: {} }
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

export const Workflow = mongoose.model("Workflow", workflowSchema);
