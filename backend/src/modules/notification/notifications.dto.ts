export enum AudienceType {
  ALL = 'all',
  SELECTED = 'selected',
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