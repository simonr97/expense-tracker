export type UserPlan = 'FREE' | 'PRO';

export interface UserProfile {
  id: string;
  email: string;
  plan: UserPlan;
  name: string | null;
  picture: string | null;
}
