import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PLANS, useAppStore } from "@/store/useAppStore";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  Bell,
  ChevronRight,
  Clock,
  CreditCard,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";

export default function DashboardPage() {
  const navigate = useNavigate();
  const walletBalance = useAppStore((s) => s.walletBalance);
  const activePlan = useAppStore((s) => s.activePlan);
  const claimReward = useAppStore((s) => s.claimDailyReward);
  const currentUser = useAppStore((s) => s.currentUser);
  const transactions = useAppStore((s) => s.transactions);
  const pendingPayments = useAppStore((s) => s.pendingPayments);

  const today = new Date().toISOString().split("T")[0];
  const currentPlan = activePlan
    ? (PLANS.find((p) => p.id === activePlan) ?? null)
    : null;

  // Check if already claimed today — look for daily_reward tx with today's date
  const claimedToday = transactions.some(
    (tx) =>
      tx.type === "daily_reward" &&
      (tx.status === "approved" || tx.status === "pending") &&
      tx.createdAt.split("T")[0] === today,
  );

  const canClaim = !!activePlan && !claimedToday;

  // Pending payment awaiting admin verification
  const pendingPayment = pendingPayments.find(
    (p) => p.status === "awaiting_admin_verification",
  );

  const greetingPhone = currentUser?.phone ?? "";

  const quickLinks = [
    {
      label: "Plans",
      icon: <CreditCard size={20} />,
      to: "/plans" as const,
      ocid: "dashboard.plans_link",
    },
    {
      label: "Wallet",
      icon: <Wallet size={20} />,
      to: "/wallet" as const,
      ocid: "dashboard.wallet_link",
    },
    {
      label: "Referral",
      icon: <Users size={20} />,
      to: "/referral" as const,
      ocid: "dashboard.referral_link",
    },
    {
      label: "Withdraw",
      icon: <ArrowDownToLine size={20} />,
      to: "/withdraw" as const,
      ocid: "dashboard.withdraw_link",
    },
  ];

  return (
    <Layout>
      <div className="px-4 pt-5 pb-4 space-y-4">
        {/* Greeting */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground text-sm">Welcome back 👋</p>
            <h2 className="font-display font-bold text-xl text-foreground mt-0.5">
              {greetingPhone || "—"}
            </h2>
          </div>
          {currentPlan && (
            <Badge
              data-ocid="dashboard.active_plan_badge"
              className="bg-primary/20 text-primary border border-primary/30 font-semibold text-xs px-3 py-1"
            >
              {currentPlan.name} Active
            </Badge>
          )}
        </div>

        {/* Balance card */}
        <div
          data-ocid="dashboard.balance_card"
          className="bg-card rounded-2xl p-5 border border-border shadow-elevated"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-wider font-medium">
                Wallet Balance
              </p>
              <p className="font-display font-bold text-4xl text-foreground mt-1">
                ₹
                {walletBalance.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                })}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center">
              <Wallet size={22} className="text-primary" />
            </div>
          </div>
          {currentPlan && (
            <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                <TrendingUp size={13} />
                <span>Daily reward</span>
              </div>
              <span className="text-primary font-bold text-sm">
                +₹{currentPlan.dailyReward}/day
              </span>
            </div>
          )}
        </div>

        {/* Pending payment notice */}
        {pendingPayment && (
          <div
            data-ocid="dashboard.pending_payment_notice"
            className="bg-accent/10 border border-accent/30 rounded-xl p-4 flex items-start gap-3"
          >
            <Clock size={18} className="text-accent mt-0.5 shrink-0" />
            <div className="min-w-0">
              <p className="text-foreground font-semibold text-sm">
                {pendingPayment.planName} — Awaiting Approval
              </p>
              <p className="text-muted-foreground text-xs mt-0.5">
                ₹{pendingPayment.amount} · UTR: {pendingPayment.utrNumber}
              </p>
              <p className="text-accent text-xs font-medium mt-1">
                Payment is pending admin verification
              </p>
            </div>
          </div>
        )}

        {/* Daily reward claim */}
        {activePlan && currentPlan ? (
          <div
            data-ocid="dashboard.reward_section"
            className="bg-card rounded-2xl border border-border overflow-hidden"
          >
            <div className="px-4 pt-4 pb-2">
              <div className="flex items-center justify-between mb-1">
                <span className="font-display font-bold text-foreground text-sm">
                  {currentPlan.name}
                </span>
                <span className="text-muted-foreground text-xs">
                  {currentPlan.durationDays} days
                </span>
              </div>
              <p className="text-muted-foreground text-xs">
                Earn{" "}
                <span className="text-accent font-bold">
                  ₹{currentPlan.dailyReward}
                </span>{" "}
                every day · Total ₹
                {currentPlan.totalReward.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="px-4 pb-4 pt-2">
              <Button
                type="button"
                onClick={() => {
                  if (canClaim) claimReward();
                }}
                disabled={!canClaim}
                data-ocid="dashboard.claim_reward_button"
                className={cn(
                  "w-full h-12 rounded-xl font-display font-bold text-base tracking-wide transition-smooth",
                  canClaim
                    ? "bg-primary text-primary-foreground hover:brightness-110 shadow-elevated"
                    : "bg-muted text-muted-foreground cursor-not-allowed",
                )}
              >
                <Sparkles size={18} className="mr-2" />
                {canClaim ? "Claim Daily Reward" : "Already Claimed Today ✔"}
              </Button>
            </div>
          </div>
        ) : !pendingPayment ? (
          <div
            data-ocid="dashboard.no_plan_card"
            className="bg-card rounded-2xl p-5 border border-border text-center space-y-3"
          >
            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mx-auto">
              <CreditCard size={26} className="text-muted-foreground" />
            </div>
            <div>
              <p className="font-display font-bold text-foreground">
                No Active Plan
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Purchase a membership plan to start earning daily rewards.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => navigate({ to: "/plans" })}
              data-ocid="dashboard.browse_plans_button"
              className="w-full h-11 rounded-xl bg-primary text-primary-foreground font-bold shadow-elevated"
            >
              Browse Plans
            </Button>
          </div>
        ) : null}

        {/* Quick nav links */}
        <div>
          <h3 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
            Quick Access
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {quickLinks.map((item) => (
              <button
                type="button"
                key={item.label}
                onClick={() => navigate({ to: item.to })}
                data-ocid={item.ocid}
                className="bg-card rounded-xl p-3 border border-border flex flex-col items-center gap-2 transition-smooth hover:border-primary/50 hover:bg-primary/5"
              >
                <span className="text-primary">{item.icon}</span>
                <span className="text-muted-foreground text-xs font-medium">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 pb-2">
          <div
            data-ocid="dashboard.referral_stat"
            className="bg-card rounded-xl p-4 border border-border"
          >
            <div className="flex items-center gap-2 mb-1">
              <Users size={14} className="text-primary" />
              <span className="text-muted-foreground text-xs uppercase tracking-wider font-medium">
                Referrals
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate({ to: "/referral" })}
              data-ocid="dashboard.referral_stat_link"
              className="flex items-center gap-1 text-primary text-sm font-semibold mt-1"
            >
              View Details <ChevronRight size={14} />
            </button>
          </div>
          <div
            data-ocid="dashboard.notifications_stat"
            className="bg-card rounded-xl p-4 border border-border"
          >
            <div className="flex items-center gap-2 mb-1">
              <Bell size={14} className="text-primary" />
              <span className="text-muted-foreground text-xs uppercase tracking-wider font-medium">
                Alerts
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate({ to: "/notifications" })}
              data-ocid="dashboard.notifications_stat_link"
              className="flex items-center gap-1 text-primary text-sm font-semibold mt-1"
            >
              View All <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
