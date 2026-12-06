import { z } from "zod";
import { AudienceType } from "./notifications.dto";


export const notificationContentBlockSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("text"),
    value: z.string(),
  }),
  z.object({
    type: z.literal("image"),
    url: z.url(),
    alt: z.string().optional(),
  }),
]);
export const createNotificationSchema = z.object({
  sender_name: z.string().min(1).max(50),
  title: z.string().min(1).max(50),
  content: z.array(notificationContentBlockSchema),
  audience_type: z.enum(AudienceType),
  audience_ids_user: z.array(z.string()).optional(),
});