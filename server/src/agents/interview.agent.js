export async function interviewAgent({ hiringSpec, candidate }) {
  return {
    success: true,
    data: {
      rounds: hiringSpec.interview_rounds,
      questions: [
        `Explain a recent ${hiringSpec.required_skills[0] || "technical"} project you built.`,
        "How do you debug production UI issues?",
        "Describe how you would improve performance in a web application."
      ],
      coding_task: `Build a small interface using ${hiringSpec.required_skills.join(", ")}.`,
      rubric: ["technical correctness", "communication", "maintainability"],
      candidate_name: candidate.name
    }
  };
}
