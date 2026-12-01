import { z } from "zod";

export const createStudyDeskSchema = z.object({
  user_id: z.string(),
  course_id: z.number().int().positive(),
  step_id: z.number().int().positive(),
});
