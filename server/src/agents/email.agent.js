import { loadSpec } from "../utils/specLoader.js";

function render(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] || "");
}

export async function emailAgent({ candidate, job, decision }) {
  const templates = loadSpec("email/templates.json");
  const selected = decision.status === "shortlisted" ? templates.interview : templates.rejection;
  const values = { candidateName: candidate.name, jobTitle: job.title };

  return {
    success: true,
    data: {
      provider: "resend",
      to: candidate.email,
      subject: render(selected.subject, values),
      body: render(selected.body, values),
      sent: Boolean(process.env.RESEND_API_KEY)
    }
  };
}
