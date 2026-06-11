import type {
  MembershipPlan,
  Notification,
  PendingPayment,
  PlanId,
  ReferralUser,
  Transaction,
  UserProfile,
} from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const PLANS: MembershipPlan[] = [
  {
    id: "A",
    name: "Plan A",
    cost: 70,
    dailyReward: 50,
    durationDays: 30,
    totalReward: 1500,
  },
  {
    id: "B",
    name: "Plan B",
    cost: 150,
    dailyReward: 70,
    durationDays: 30,
    totalReward: 2100,
  },
  {
    id: "C",
    name: "Plan C",
    cost: 300,
    dailyReward: 150,
    durationDays: 30,
    totalReward: 4500,
  },
  {
    id: "D",
    name: "Plan D",
    cost: 500,
    dailyReward: 250,
    durationDays: 30,
    totalReward: 7500,
  },
  {
    id: "E",
    name: "Plan E",
    cost: 999,
    dailyReward: 500,
    durationDays: 30,
    totalReward: 15000,
  },
];

interface AppState {
  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Auth
  isAuthenticated: boolean;
  currentUser: UserProfile | null;
  login: (phone: string) => void;
  logout: () => void;
  updateProfile: (fields: Partial<Omit<UserProfile, "phone">>) => void;
  setAvatar: (base64: string) => void;

  // Wallet
  walletBalance: number;
  transactions: Transaction[];

  // Plan
  activePlan: PlanId | null;
  purchasePlan: (planId: PlanId, utrNumber: string) => void;

  // Pending payments
  pendingPayments: PendingPayment[];

  // Daily reward
  lastRewardDate: string | null;
  claimDailyReward: () => void;

  // Referrals
  referrals: ReferralUser[];

  // Notifications
  notifications: Notification[];
  addNotification: (
    notification: Omit<Notification, "id" | "createdAt" | "isRead">,
  ) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Withdrawal
  requestWithdrawal: (amount: number, description: string) => void;
}

const EMPTY_USER_STATE = {
  isAuthenticated: false,
  currentUser: null,
  walletBalance: 0,
  transactions: [] as Transaction[],
  activePlan: null,
  pendingPayments: [] as PendingPayment[],
  referrals: [] as ReferralUser[],
  notifications: [] as Notification[],
  lastRewardDate: null,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isDarkMode: true,
      toggleDarkMode: () => {
        const next = !get().isDarkMode;
        set({ isDarkMode: next });
        if (next) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      },

      ...EMPTY_USER_STATE,

      login: (phone) =>
        set({
          isAuthenticated: true,
          currentUser: { phone },
        }),

      logout: () => set(EMPTY_USER_STATE),

      updateProfile: (fields) =>
        set((s) => ({
          currentUser: s.currentUser
            ? { ...s.currentUser, ...fields }
            : { phone: "", ...fields },
        })),

      setAvatar: (base64) =>
        set((s) => ({
          currentUser: s.currentUser
            ? { ...s.currentUser, avatarBase64: base64 }
            : { phone: "", avatarBase64: base64 },
        })),

      purchasePlan: (planId, utrNumber) => {
        const plan = PLANS.find((p) => p.id === planId);
        if (!plan) return;
        const payment: PendingPayment = {
          id: `pay${Date.now()}`,
          planId,
          planName: plan.name,
          amount: plan.cost,
          utrNumber,
          status: "awaiting_admin_verification",
          createdAt: new Date().toISOString(),
        };
        set((s) => {
          const notif: Notification = {
            id: `n${Date.now()}`,
            type: "system",
            title: "Payment Submitted",
            message: `Your payment for ${plan.name} (₹${plan.cost}) is under review. UTR: ${utrNumber}`,
            isRead: false,
            createdAt: new Date().toISOString(),
          };
          return {
            pendingPayments: [payment, ...s.pendingPayments],
            notifications: [notif, ...s.notifications],
          };
        });
      },

      claimDailyReward: () => {
        const today = new Date().toISOString().split("T")[0];
        const { activePlan, lastRewardDate } = get();
        if (!activePlan || lastRewardDate === today) return;
        const plan = PLANS.find((p) => p.id === activePlan);
        if (!plan) return;
        const tx: Transaction = {
          id: `t${Date.now()}`,
          type: "daily_reward",
          amount: plan.dailyReward,
          status: "approved",
          createdAt: new Date().toISOString(),
          description: `Daily reward – ${plan.name}`,
        };
        const notif: Notification = {
          id: `n${Date.now() + 1}`,
          type: "reward",
          title: "Daily Reward Claimed!",
          message: `₹${plan.dailyReward} added to your wallet.`,
          isRead: false,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          lastRewardDate: today,
          walletBalance: s.walletBalance + plan.dailyReward,
          transactions: [tx, ...s.transactions],
          notifications: [notif, ...s.notifications],
        }));
      },

      requestWithdrawal: (amount, description) => {
        const tx: Transaction = {
          id: `t${Date.now()}`,
          type: "withdrawal",
          amount,
          status: "pending",
          createdAt: new Date().toISOString(),
          description,
        };
        const notif: Notification = {
          id: `n${Date.now() + 1}`,
          type: "system",
          title: "Withdrawal Requested",
          message: `Withdrawal of ₹${amount} submitted. Admin will process within 24-48 hours.`,
          isRead: false,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          transactions: [tx, ...s.transactions],
          notifications: [notif, ...s.notifications],
        }));
      },

      addNotification: (notification) => {
        const notif: Notification = {
          ...notification,
          id: `n${Date.now()}`,
          isRead: false,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ notifications: [notif, ...s.notifications] }));
      },

      markNotificationRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n,
          ),
        })),

      markAllNotificationsRead: () =>
        set((s) => ({
          notifications: s.notifications.map((n) => ({ ...n, isRead: true })),
        })),
    }),
    {
      name: "fintech-rewards-store",
      version: 5,
      migrate: (persisted: unknown, fromVersion: number) => {
        const state = persisted as Record<string, unknown>;
        // v4+: reset stale wallet balance of 50 from prior versions
        if (fromVersion < 4) {
          state.walletBalance = 0;
        }
        // v5: rename isDark -> isDarkMode, isLoggedIn -> isAuthenticated
        if (fromVersion < 5) {
          if ("isDark" in state) {
            state.isDarkMode = state.isDark;
            state.isDark = undefined;
          }
          if ("isLoggedIn" in state) {
            state.isAuthenticated = state.isLoggedIn;
            state.isLoggedIn = undefined;
          }
          // Normalize user object to new UserProfile shape
          if (state.user && typeof state.user === "object") {
            const oldUser = state.user as Record<string, unknown>;
            state.currentUser = oldUser.phone
              ? {
                  phone: oldUser.phone,
                  ...(oldUser.name ? { name: oldUser.name } : {}),
                  ...(oldUser.email ? { email: oldUser.email } : {}),
                  ...(oldUser.avatar ? { avatarBase64: oldUser.avatar } : {}),
                }
              : null;
            state.user = undefined;
          }
          // Normalize old referrals array
          if (Array.isArray(state.referrals)) {
            state.referrals = [];
          }
          // Normalize old transactions
          if (Array.isArray(state.transactions)) {
            state.transactions = [];
          }
          // Drop stale derived fields
          state.totalReferralEarnings = undefined;
          state.lastRewardDate = undefined;
        }
        return state;
      },
      onRehydrateStorage: () => (state) => {
        if (state) {
          if (state.isDarkMode) {
            document.documentElement.classList.add("dark");
          } else {
            document.documentElement.classList.remove("dark");
          }
        }
      },
    },
  ),
);
