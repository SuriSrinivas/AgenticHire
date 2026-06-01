import { z } from "zod";

export const candidateUploadSchema = z.object({
  job_id: z.string().min(1),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().default("")
});
