export type CommunityType = 'public' | 'private' | 'organization';

export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType;
  createdAt: Date;
}