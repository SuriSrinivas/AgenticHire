import { matchingAgent } from "../src/agents/matching.agent.js";

test("matching score is derived from specs and resume data", async () => {
  const result = await matchingAgent({
    parsedResume: { skills: ["React", "JavaScript", "CSS", "Next.js"], experience: 3 },
    hiringSpec: {
      required_skills: ["React", "JavaScript", "CSS"],
      preferred_skills: ["Next.js", "Tailwind CSS"],
      min_experience: 2,
      minimum_score: 75
    },
    ragContext: []
  });

  expect(result.data.match_score).toBe(90);
  expect(result.data.recommendation).toBe("Shortlist");
});
