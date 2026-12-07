import { z } from "zod";
import { AudienceType } from "./notifications.dto";


export const notificationContentBlockSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("text"),
    value: z.string(),
  }),
  z.object({
    type: z.literal("image"),
    url: z.string(),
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


export const updateNotificationSchema = z.object({
  sender_name: z.string().min(1).max(50).optional(),
  title: z.string().min(1).max(50).optional(),
  content: z.array(notificationContentBlockSchema).optional(),
  audience_type: z.enum(AudienceType).optional(),
  audience_ids_user: z.array(z.string()).optional(),
});