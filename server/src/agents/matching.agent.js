import { loadScoringSpec } from "../utils/specLoader.js";

export async function matchingAgent({ parsedResume, hiringSpec, ragContext }) {
  const scoring = loadScoringSpec();
  const candidateSkills = new Set((parsedResume.skills || []).map((skill) => skill.toLowerCase()));
  const required = hiringSpec.required_skills || [];
  const preferred = hiringSpec.preferred_skills || [];

  const requiredMatches = required.filter((skill) => candidateSkills.has(skill.toLowerCase()));
  const preferredMatches = preferred.filter((skill) => candidateSkills.has(skill.toLowerCase()));
  const requiredScore = required.length ? (requiredMatches.length / required.length) * scoring.required_skill_weight : scoring.required_skill_weight;
  const preferredScore = preferred.length ? (preferredMatches.length / preferred.length) * scoring.preferred_skill_weight : scoring.preferred_skill_weight;
  const experienceScore = parsedResume.experience >= (hiringSpec.min_experience || 0) ? scoring.experience_weight : 0;
  const matchScore = Math.round(requiredScore + preferredScore + experienceScore);

  return {
    success: true,
    data: {
      match_score: matchScore,
      missing_skills: required.filter((skill) => !candidateSkills.has(skill.toLowerCase())),
      recommendation: matchScore >= hiringSpec.minimum_score ? "Shortlist" : "Review",
      rag_context_used: ragContext.length
    }
  };
}
