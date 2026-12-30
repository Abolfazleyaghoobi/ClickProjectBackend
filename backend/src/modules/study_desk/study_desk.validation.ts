import { z } from "zod";

export const createStudyDeskSchema = z.object({
  user_id: z.string(),
  course_id: z.number().int().positive(),
  step_ids: z.union([
    z.array(z.number().int().positive()),
    z.string().transform((val) => {
      try {
        const parsed = JSON.parse(val);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => Number(item));
        }
      } catch {
        // Fallback
      }
      return val
        .split(",")
        .map((item) => Number(item.trim()))
        .filter((num) => !isNaN(num) && num > 0);
    }),
    z.number().int().positive().transform((val) => [val]),
  ]).optional(),
  step_id: z.number().int().positive().optional(),
}).transform((data) => {
  let ids: number[] = [];
  if (data.step_ids) {
    if (Array.isArray(data.step_ids)) {
      ids = data.step_ids;
    } else {
      ids = [data.step_ids as unknown as number];
    }
  } else if (data.step_id) {
    ids = [data.step_id];
  }
  
  return {
    user_id: data.user_id,
    course_id: data.course_id,
    step_ids: ids,
  };
}).refine((data) => data.step_ids.length > 0, {
  message: "At least one step_id is required",
  path: ["step_ids"],
});



