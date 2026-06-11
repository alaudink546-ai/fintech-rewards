import { u as useAppStore, a as useNavigate, j as jsxRuntimeExports } from "./index-BdpmrQjP.js";
import { L as Layout } from "./Layout-Br40LgIj.js";
import { B as Badge } from "./badge-DQWs2Xd6.js";
import { B as Button } from "./button-sLMmNhLL.js";
import { c as createLucideIcon, a as cn } from "./createLucideIcon-fBJSAEJL.js";
import { T as TrendingUp } from "./trending-up-6mF5XH5X.js";
import "./user-DVGlYw_N.js";
import "./arrow-left-BjuW75wG.js";
import "./index-C1Z5ug9m.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
];
const ArrowDown = createLucideIcon("arrow-down", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" }],
  ["path", { d: "M12 8v13", key: "1c76mn" }],
  ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" }],
  [
    "path",
    {
      d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
      key: "1ihvrl"
    }
  ]
];
const Gift = createLucideIcon("gift", __iconNode);
const TYPE_CONFIG = {
  daily_reward: {
    label: "Daily Reward",
    color: "text-primary",
    icon: TrendingUp,
    bg: "bg-primary/10"
  },
  referral_bonus: {
    label: "Referral Bonus",
    color: "text-accent",
    icon: Gift,
    bg: "bg-accent/10"
  },
  withdrawal: {
    label: "Withdrawal",
    color: "text-destructive",
    icon: ArrowDown,
    bg: "bg-destructive/10"
  }
};
function WalletPage() {
  const walletBalance = useAppStore((s) => s.walletBalance);
  const allTransactions = useAppStore((s) => s.transactions);
  const transactions = allTransactions.filter((tx) => tx.status === "approved");
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Wallet", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-4 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "wallet.balance_card",
        className: "bg-card rounded-2xl p-5 border border-border shadow-elevated relative overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 gradient-card opacity-50" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs uppercase tracking-wider", children: "Total Balance" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-4xl text-foreground mt-1", children: [
              "₹",
              walletBalance.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-2", children: "Used for referral bonuses and plan rewards only." })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: () => navigate({ to: "/withdraw" }),
          "data-ocid": "wallet.withdraw_button",
          className: "h-12 rounded-xl bg-primary text-primary-foreground font-bold shadow-elevated flex items-center gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 16 }),
            " Withdraw"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: () => navigate({ to: "/plans" }),
          "data-ocid": "wallet.invest_button",
          className: "h-12 rounded-xl border-border font-bold flex items-center gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 16 }),
            " Invest"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground mb-3", children: "Transaction History" }),
      transactions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "wallet.empty_state",
          className: "bg-card rounded-2xl p-8 border border-border text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl mb-3", children: "💳" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "No transactions yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Purchase a plan or earn referral bonuses to see your transaction history here." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "wallet.transactions_list", className: "space-y-2", children: transactions.map((tx, idx) => {
        const config = TYPE_CONFIG[tx.type];
        const Icon = config.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `wallet.transaction.item.${idx + 1}`,
            className: "bg-card rounded-xl p-3 border border-border flex items-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                    config.bg
                  ),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: config.color })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground text-sm font-medium truncate", children: tx.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: new Date(tx.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: cn(
                      "font-bold text-sm",
                      tx.type === "withdrawal" ? "text-destructive" : "text-primary"
                    ),
                    children: [
                      tx.type !== "withdrawal" ? "+" : "-",
                      "₹",
                      Math.abs(tx.amount).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: cn(
                      "text-[10px] px-1.5 py-0 capitalize",
                      tx.status === "approved" ? "bg-green-500/15 text-green-400 border-0" : tx.status === "pending" ? "bg-yellow-500/15 text-yellow-400 border-0" : "bg-destructive/15 text-destructive border-0"
                    ),
                    children: tx.status
                  }
                )
              ] })
            ]
          },
          tx.id
        );
      }) })
    ] })
  ] }) });
}
export {
  WalletPage as default
};
