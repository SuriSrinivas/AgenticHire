import fs from "fs";
import pdf from "pdf-parse";

export async function resumeParserAgent({ candidate }) {
  let text = "";
  try {
    const buffer = fs.readFileSync(candidate.resume_url);
    const parsed = await pdf(buffer);
    text = parsed.text || "";
  } catch (error) {
    text = "";
  }

  const skills = ["React", "JavaScript", "CSS", "Node.js", "Next.js", "Tailwind CSS"].filter((skill) =>
    text.toLowerCase().includes(skill.toLowerCase())
  );
  const experienceMatch = text.match(/(\d+)\+?\s*(years|yrs)/i);

  return {
    success: true,
    data: {
      name: candidate.name,
      email: candidate.email,
      skills,
      experience: experienceMatch ? Number(experienceMatch[1]) : 0,
      education: text.match(/b\.?tech|bachelor|master|m\.?tech/i)?.[0] || "",
      raw_text_length: text.length
    }
  };
}
