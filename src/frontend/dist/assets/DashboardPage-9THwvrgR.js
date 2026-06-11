import { a as useNavigate, u as useAppStore, P as PLANS, j as jsxRuntimeExports } from "./index-BdpmrQjP.js";
import { L as Layout, W as Wallet, U as Users, B as Bell } from "./Layout-Br40LgIj.js";
import { B as Badge } from "./badge-DQWs2Xd6.js";
import { B as Button } from "./button-sLMmNhLL.js";
import { c as createLucideIcon, a as cn } from "./createLucideIcon-fBJSAEJL.js";
import { T as TrendingUp } from "./trending-up-6mF5XH5X.js";
import { C as Clock } from "./clock-B02lY3d-.js";
import { S as Sparkles } from "./sparkles-FR7OARM4.js";
import { C as CreditCard } from "./credit-card-B_xB1cFD.js";
import { C as ChevronRight } from "./chevron-right-BPFB0Ugp.js";
import "./user-DVGlYw_N.js";
import "./arrow-left-BjuW75wG.js";
import "./index-C1Z5ug9m.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 17V3", key: "1cwfxf" }],
  ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
  ["path", { d: "M19 21H5", key: "150jfl" }]
];
const ArrowDownToLine = createLucideIcon("arrow-down-to-line", __iconNode);
function DashboardPage() {
  const navigate = useNavigate();
  const walletBalance = useAppStore((s) => s.walletBalance);
  const activePlan = useAppStore((s) => s.activePlan);
  const claimReward = useAppStore((s) => s.claimDailyReward);
  const currentUser = useAppStore((s) => s.currentUser);
  const transactions = useAppStore((s) => s.transactions);
  const pendingPayments = useAppStore((s) => s.pendingPayments);
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const currentPlan = activePlan ? PLANS.find((p) => p.id === activePlan) ?? null : null;
  const claimedToday = transactions.some(
    (tx) => tx.type === "daily_reward" && (tx.status === "approved" || tx.status === "pending") && tx.createdAt.split("T")[0] === today
  );
  const canClaim = !!activePlan && !claimedToday;
  const pendingPayment = pendingPayments.find(
    (p) => p.status === "awaiting_admin_verification"
  );
  const greetingPhone = (currentUser == null ? void 0 : currentUser.phone) ?? "";
  const quickLinks = [
    {
      label: "Plans",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 20 }),
      to: "/plans",
      ocid: "dashboard.plans_link"
    },
    {
      label: "Wallet",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 20 }),
      to: "/wallet",
      ocid: "dashboard.wallet_link"
    },
    {
      label: "Referral",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 20 }),
      to: "/referral",
      ocid: "dashboard.referral_link"
    },
    {
      label: "Withdraw",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownToLine, { size: 20 }),
      to: "/withdraw",
      ocid: "dashboard.withdraw_link"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-5 pb-4 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Welcome back 👋" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mt-0.5", children: greetingPhone || "—" })
      ] }),
      currentPlan && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          "data-ocid": "dashboard.active_plan_badge",
          className: "bg-primary/20 text-primary border border-primary/30 font-semibold text-xs px-3 py-1",
          children: [
            currentPlan.name,
            " Active"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "dashboard.balance_card",
        className: "bg-card rounded-2xl p-5 border border-border shadow-elevated",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs uppercase tracking-wider font-medium", children: "Wallet Balance" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-4xl text-foreground mt-1", children: [
                "₹",
                walletBalance.toLocaleString("en-IN", {
                  minimumFractionDigits: 2
                })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 22, className: "text-primary" }) })
          ] }),
          currentPlan && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 pt-3 border-t border-border flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 13 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Daily reward" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-bold text-sm", children: [
              "+₹",
              currentPlan.dailyReward,
              "/day"
            ] })
          ] })
        ]
      }
    ),
    pendingPayment && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "dashboard.pending_payment_notice",
        className: "bg-accent/10 border border-accent/30 rounded-xl p-4 flex items-start gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 18, className: "text-accent mt-0.5 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground font-semibold text-sm", children: [
              pendingPayment.planName,
              " — Awaiting Approval"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs mt-0.5", children: [
              "₹",
              pendingPayment.amount,
              " · UTR: ",
              pendingPayment.utrNumber
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-xs font-medium mt-1", children: "Payment is pending admin verification" })
          ] })
        ]
      }
    ),
    activePlan && currentPlan ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "dashboard.reward_section",
        className: "bg-card rounded-2xl border border-border overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-sm", children: currentPlan.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs", children: [
                currentPlan.durationDays,
                " days"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs", children: [
              "Earn",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-bold", children: [
                "₹",
                currentPlan.dailyReward
              ] }),
              " ",
              "every day · Total ₹",
              currentPlan.totalReward.toLocaleString("en-IN")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              onClick: () => {
                if (canClaim) claimReward();
              },
              disabled: !canClaim,
              "data-ocid": "dashboard.claim_reward_button",
              className: cn(
                "w-full h-12 rounded-xl font-display font-bold text-base tracking-wide transition-smooth",
                canClaim ? "bg-primary text-primary-foreground hover:brightness-110 shadow-elevated" : "bg-muted text-muted-foreground cursor-not-allowed"
              ),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 18, className: "mr-2" }),
                canClaim ? "Claim Daily Reward" : "Already Claimed Today ✔"
              ]
            }
          ) })
        ]
      }
    ) : !pendingPayment ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "dashboard.no_plan_card",
        className: "bg-card rounded-2xl p-5 border border-border text-center space-y-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 26, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground", children: "No Active Plan" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Purchase a membership plan to start earning daily rewards." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              onClick: () => navigate({ to: "/plans" }),
              "data-ocid": "dashboard.browse_plans_button",
              className: "w-full h-11 rounded-xl bg-primary text-primary-foreground font-bold shadow-elevated",
              children: "Browse Plans"
            }
          )
        ]
      }
    ) : null,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3", children: "Quick Access" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: quickLinks.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: item.to }),
          "data-ocid": item.ocid,
          className: "bg-card rounded-xl p-3 border border-border flex flex-col items-center gap-2 transition-smooth hover:border-primary/50 hover:bg-primary/5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: item.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs font-medium", children: item.label })
          ]
        },
        item.label
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 pb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "dashboard.referral_stat",
          className: "bg-card rounded-xl p-4 border border-border",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 14, className: "text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs uppercase tracking-wider font-medium", children: "Referrals" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => navigate({ to: "/referral" }),
                "data-ocid": "dashboard.referral_stat_link",
                className: "flex items-center gap-1 text-primary text-sm font-semibold mt-1",
                children: [
                  "View Details ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "dashboard.notifications_stat",
          className: "bg-card rounded-xl p-4 border border-border",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 14, className: "text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs uppercase tracking-wider font-medium", children: "Alerts" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => navigate({ to: "/notifications" }),
                "data-ocid": "dashboard.notifications_stat_link",
                className: "flex items-center gap-1 text-primary text-sm font-semibold mt-1",
                children: [
                  "View All ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 })
                ]
              }
            )
          ]
        }
      )
    ] })
  ] }) });
}
export {
  DashboardPage as default
};
