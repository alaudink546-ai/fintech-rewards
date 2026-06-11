import { u as useAppStore, a as useNavigate, j as jsxRuntimeExports, P as PLANS } from "./index-BdpmrQjP.js";
import { L as Layout } from "./Layout-Br40LgIj.js";
import { c as createLucideIcon, a as cn } from "./createLucideIcon-fBJSAEJL.js";
import { C as Check } from "./check-Cwavu6WL.js";
import "./user-DVGlYw_N.js";
import "./arrow-left-BjuW75wG.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function PlansPage() {
  const activePlan = useAppStore((s) => s.activePlan);
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Membership Plans", showBack: true, backTo: "/dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: "Choose a plan and start earning daily rewards. Payment is verified before activation." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: PLANS.map((plan, idx) => {
      const isActive = activePlan === plan.id;
      const isPopular = plan.id === "D";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `plans.plan_card.${idx + 1}`,
          className: cn(
            "bg-card rounded-2xl border transition-smooth relative overflow-hidden",
            isActive ? "border-primary shadow-elevated" : isPopular ? "border-accent/50" : "border-border"
          ),
          children: [
            isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-bl-xl flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 10 }),
              " ACTIVE"
            ] }),
            isPopular && !isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 bg-accent text-accent-foreground text-[10px] font-bold px-3 py-1 rounded-bl-xl", children: "POPULAR" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: cn(
                        "text-xs font-bold uppercase tracking-widest mb-1",
                        isActive ? "text-primary" : plan.id === "E" ? "text-accent" : plan.id === "D" ? "text-primary" : "text-muted-foreground"
                      ),
                      children: plan.name
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-3xl text-foreground", children: [
                      "₹",
                      plan.cost
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "/ month" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-0.5", children: "Daily Reward" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-2xl text-primary", children: [
                    "₹",
                    plan.dailyReward
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "per day" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 mb-4", children: [
                { label: "Daily", value: `₹${plan.dailyReward}` },
                { label: "Duration", value: `${plan.durationDays}d` },
                { label: "Total", value: `₹${plan.totalReward}` }
              ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-muted/40 rounded-xl p-2.5 text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-[10px] uppercase tracking-wide mb-0.5", children: label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: value })
                  ]
                },
                label
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 space-y-1.5", children: [
                `₹${plan.dailyReward}/day daily reward`,
                `${plan.durationDays} days plan duration`,
                `Total ₹${plan.totalReward} earnings`
              ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 10, className: "text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: f })
              ] }, f)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({
                    to: "/payment",
                    search: { planId: plan.id }
                  }),
                  disabled: isActive,
                  "data-ocid": `plans.select_button.${idx + 1}`,
                  className: cn(
                    "w-full h-11 rounded-xl font-bold text-sm transition-smooth flex items-center justify-center gap-2",
                    isActive ? "bg-primary/20 text-primary cursor-default" : "bg-primary text-primary-foreground shadow-elevated hover:brightness-110 active:scale-95"
                  ),
                  children: isActive ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14 }),
                    " Current Plan"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 14 }),
                    " Select — ₹",
                    plan.cost
                  ] })
                }
              )
            ] })
          ]
        },
        plan.id
      );
    }) })
  ] }) });
}
export {
  PlansPage as default
};
