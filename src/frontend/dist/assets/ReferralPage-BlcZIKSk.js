import { u as useAppStore, r as reactExports, j as jsxRuntimeExports } from "./index-BdpmrQjP.js";
import { L as Layout } from "./Layout-Br40LgIj.js";
import { B as Badge } from "./badge-DQWs2Xd6.js";
import { B as Button } from "./button-sLMmNhLL.js";
import { c as createLucideIcon, a as cn } from "./createLucideIcon-fBJSAEJL.js";
import { C as Check } from "./check-Cwavu6WL.js";
import { C as CircleCheck } from "./circle-check-Ba9AbSJN.js";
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
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 21a8 8 0 0 0-16 0", key: "3ypg7q" }],
  ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
  ["path", { d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3", key: "10s06x" }]
];
const UsersRound = createLucideIcon("users-round", __iconNode);
function ReferralPage() {
  const currentUser = useAppStore((s) => s.currentUser);
  const referrals = useAppStore((s) => s.referrals);
  const [copied, setCopied] = reactExports.useState(false);
  const referralCode = (currentUser == null ? void 0 : currentUser.phone) ? `REF${currentUser.phone.replace(/\D/g, "").slice(-6)}` : "—";
  const totalReferrals = referrals.length;
  const totalEarnings = referrals.filter((r) => r.planActivated).reduce((sum, r) => sum + r.bonusAmount, 0);
  function maskPhone(phone) {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 4) return "****";
    return `+91 ****${digits.slice(-4)}`;
  }
  function copyCode() {
    navigator.clipboard.writeText(referralCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    });
  }
  function shareCode() {
    const text = `Join Fintech Rewards and earn daily rewards! Use my referral code: ${referralCode}. Sign up now.`;
    if (navigator.share) {
      navigator.share({ title: "Fintech Rewards", text });
    } else {
      navigator.clipboard.writeText(text);
    }
  }
  const howItWorks = [
    {
      step: "1",
      label: "Share your code",
      desc: "Share your unique referral code with friends"
    },
    {
      step: "2",
      label: "Friend signs up",
      desc: "Friend creates an account using your referral code"
    },
    {
      step: "3",
      label: "Friend activates a plan",
      desc: "You earn a bonus instantly added to your wallet"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Referral", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "referral.stats.total_referrals",
          className: "bg-card rounded-2xl p-4 border border-border text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-3xl text-primary", children: totalReferrals }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1", children: "Total Referrals" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "referral.stats.total_earnings",
          className: "bg-card rounded-2xl p-4 border border-border text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-3xl text-accent", children: [
              "₹",
              totalEarnings
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1", children: "Total Earnings" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "referral.code_card",
        className: "bg-card rounded-2xl p-4 border border-primary/30 relative overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/5 pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs uppercase tracking-wider mb-2", children: "Your Referral Code" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 bg-background rounded-xl px-4 py-3 border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-2xl text-primary tracking-widest", children: referralCode }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  onClick: copyCode,
                  "data-ocid": "referral.copy_button",
                  className: cn(
                    "h-12 w-12 rounded-xl font-bold transition-all shrink-0",
                    copied ? "bg-primary/20 text-primary" : "bg-primary text-primary-foreground"
                  ),
                  "aria-label": copied ? "Copied!" : "Copy referral code",
                  children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 18 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 18 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: shareCode,
                "data-ocid": "referral.share_button",
                className: "w-full h-10 rounded-xl border-border font-semibold gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 16 }),
                  "Share with Friends"
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-4 border border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base mb-4", children: "How it works" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: howItWorks.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground font-bold text-xs", children: item.step }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium text-sm", children: item.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5", children: item.desc })
        ] }),
        idx < howItWorks.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute left-[1.875rem] mt-7 w-px h-4 bg-border",
            style: { position: "relative", display: "none" }
          }
        )
      ] }, item.step)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground mb-3", children: "Your Referrals" }),
      referrals.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "referral.empty_state",
          className: "bg-card rounded-2xl p-8 border border-border text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UsersRound, { size: 26, className: "text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold text-sm", children: "No referrals yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1 leading-relaxed", children: "Share your referral code to start earning bonuses when friends activate plans." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "referral.referrals_list", className: "space-y-2", children: referrals.map((ref, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `referral.item.${idx + 1}`,
          className: "bg-card rounded-xl p-3 border border-border flex items-center gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-bold text-sm", children: ref.phone.replace(/\D/g, "").slice(-1) || "?" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium text-sm truncate", children: maskPhone(ref.phone) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5", children: ref.activatedAt ? `Activated ${new Date(ref.activatedAt).toLocaleDateString("en-IN")}` : "Pending activation" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right shrink-0 flex flex-col items-end gap-1", children: ref.planActivated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary/15 text-primary border-0 text-[10px] px-2 py-0 gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 10 }),
                "Active"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-accent font-bold text-sm", children: [
                "+₹",
                ref.bonusAmount
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-muted text-muted-foreground border-0 text-[10px] px-2 py-0", children: "Pending" }) })
          ]
        },
        ref.id
      )) })
    ] })
  ] }) });
}
export {
  ReferralPage as default
};
