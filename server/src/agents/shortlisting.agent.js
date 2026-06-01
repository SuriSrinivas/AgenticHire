export async function shortlistingAgent({ matchResult, hiringSpec }) {
  const score = matchResult.match_score;
  let status = "reject";
  if (score >= hiringSpec.shortlist_threshold) status = "shortlisted";
  else if (score >= hiringSpec.hold_threshold) status = "hold";

  return {
    success: true,
    data: {
      status,
      match_score: score,
      reason: `Decision derived from spec thresholds for ${hiringSpec.role}`
    }
  };
}
