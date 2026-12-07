export enum AudienceType {
  ALL = 'all',
  USER = 'user',
}

export type NotificationContentBlock =
  | {
      type: 'text';
      value: string;
    }
  | {
      type: 'image';
      url: string;
      alt?: string;
    };


export interface CreateNotification {
  sender_name: string;
  title: string;
  content: NotificationContentBlock[];
  audience_type?: AudienceType;
  audience_ids_user?: string[];
}
export interface updateNotification {
  sender_name?: string;
  title?: string;
  content?: NotificationContentBlock[];
  audience_type?: AudienceType;
  audience_ids_user?: string[];
}