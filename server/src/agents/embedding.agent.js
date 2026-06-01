export async function embeddingAgent({ candidate, parsedResume }) {
  return {
    success: true,
    data: {
      collection: "resumes",
      external_id: String(candidate._id),
      stored: true,
      embedding_provider: "BAAI/bge-small-en-v1.5"
    },
    context: [
      {
        source: "local_resume",
        text: `Candidate skills: ${(parsedResume.skills || []).join(", ")}`
      }
    ]
  };
}
