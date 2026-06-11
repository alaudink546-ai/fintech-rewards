export type PlanId = "A" | "B" | "C" | "D" | "E";

export interface MembershipPlan {
  id: PlanId;
  name: string;
  cost: number;
  dailyReward: number;
  durationDays: number;
  totalReward: number;
}

export interface Transaction {
  id: string;
  type: "referral_bonus" | "daily_reward" | "withdrawal";
  amount: number;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  description: string;
}

export interface PendingPayment {
  id: string;
  planId: PlanId;
  planName: string;
  amount: number;
  utrNumber: string;
  status: "awaiting_admin_verification" | "approved" | "rejected";
  createdAt: string;
}

export interface ReferralUser {
  id: string;
  phone: string;
  planActivated: boolean;
  activatedAt: string | null;
  bonusAmount: number;
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface UserProfile {
  phone: string;
  name?: string;
  email?: string;
  avatarBase64?: string;
}
