import { a as useNavigate, c as useSearch, P as PLANS, u as useAppStore, r as reactExports, j as jsxRuntimeExports } from "./index-BdpmrQjP.js";
import { B as Badge } from "./badge-DQWs2Xd6.js";
import { L as Label, I as Input } from "./label-T-F0mK32.js";
import { c as createLucideIcon } from "./createLucideIcon-fBJSAEJL.js";
import { C as CircleCheck } from "./circle-check-Ba9AbSJN.js";
import { C as Clock } from "./clock-B02lY3d-.js";
import { A as ArrowLeft } from "./arrow-left-BjuW75wG.js";
import { Q as QrCode } from "./qr-code-DVar-xcl.js";
import "./index-C1Z5ug9m.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$1);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode);
function PaymentPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const planId = search.planId ?? "";
  const plan = PLANS.find((p) => p.id === planId);
  const purchasePlan = useAppStore((s) => s.purchasePlan);
  const [utr, setUtr] = reactExports.useState("");
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [qrError, setQrError] = reactExports.useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = utr.trim();
    if (!trimmed) {
      setError("Please enter your UTR number.");
      return;
    }
    if (trimmed.length < 8) {
      setError("UTR number must be at least 8 characters.");
      return;
    }
    if (!plan) return;
    setError("");
    purchasePlan(plan.id, trimmed);
    setSubmitted(true);
  };
  if (!plan) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background flex flex-col items-center justify-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-8 max-w-sm w-full text-center border border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-12 h-12 text-destructive mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-foreground mb-2", children: "Plan not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "The selected plan could not be found. Please go back and choose a plan." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/plans" }),
          className: "w-full h-11 rounded-xl bg-primary text-primary-foreground font-bold text-sm",
          "data-ocid": "payment.back_to_plans_button",
          children: "View Plans"
        }
      )
    ] }) });
  }
  if (submitted) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen bg-background flex flex-col items-center justify-center px-4",
        "data-ocid": "payment.success_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-8 max-w-sm w-full text-center shadow-elevated border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground mb-2", children: "Payment Submitted!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mb-1", children: [
            "Your payment for",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: plan.name }),
            " ",
            "of ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-bold", children: [
              "₹",
              plan.cost
            ] }),
            " is under review."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-6", children: "Your plan will be activated after admin verifies your UTR number. This usually takes up to 24 hours." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 bg-muted/40 rounded-xl p-3 mb-6 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-muted-foreground", children: "Payment submitted — awaiting admin verification" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "w-full h-11 rounded-xl bg-primary text-primary-foreground font-bold text-sm transition-smooth hover:brightness-110",
              onClick: () => navigate({ to: "/dashboard" }),
              "data-ocid": "payment.go_home_button",
              children: "Go to Dashboard"
            }
          )
        ] })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex flex-col",
      "data-ocid": "payment.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-4 py-4 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/plans" }),
              className: "p-2 rounded-xl hover:bg-muted/50 transition-colors",
              "aria-label": "Back to plans",
              "data-ocid": "payment.back_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5 text-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-bold text-foreground", children: "Complete Payment" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Scan QR & enter UTR to activate" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-4 py-6 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "bg-card rounded-2xl p-4 border border-primary/40 shadow-elevated",
              "data-ocid": "payment.plan_card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: "Selected Plan" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-foreground", children: plan.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                    "₹",
                    plan.dailyReward,
                    "/day × ",
                    plan.durationDays,
                    " days"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Amount to Pay" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-black text-primary", children: [
                    "₹",
                    plan.cost
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-[10px] mt-1", children: [
                    "Total ₹",
                    plan.totalReward
                  ] })
                ] })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-2xl p-5 border border-border",
              "data-ocid": "payment.qr_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "w-5 h-5 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: "Scan & Pay" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                  !qrError ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-2xl p-3 mb-3 shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: "/assets/images/payment-qr.jpg",
                      alt: "UPI Payment QR Code",
                      width: 192,
                      height: 192,
                      className: "w-48 h-48 object-contain",
                      onError: () => setQrError(true)
                    }
                  ) }) : (
                    /* Styled QR placeholder */
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-52 h-52 rounded-2xl border-2 border-dashed border-primary/40 bg-muted/30 flex flex-col items-center justify-center mb-3 gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "w-16 h-16 text-primary/50" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-foreground", children: "Scan to Pay" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                          "₹",
                          plan.cost
                        ] })
                      ] })
                    ] })
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: "GPay · PhonePe · Paytm · BHIM" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 rounded-2xl p-4 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-foreground text-sm mb-3", children: "How to pay" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
              "Open any UPI app (GPay, PhonePe, Paytm)",
              `Scan the QR code and pay ₹${plan.cost}`,
              "Copy the UTR / Transaction ID after payment",
              "Paste it below and tap Submit Payment"
            ].map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold", children: i + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-snug", children: step })
            ] }, step)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSubmit,
              className: "space-y-4",
              "data-ocid": "payment.form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "utr", className: "text-foreground font-semibold", children: "UTR / Transaction ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "utr",
                      type: "text",
                      placeholder: "Enter UTR number (min 8 characters)",
                      value: utr,
                      onChange: (e) => setUtr(e.target.value),
                      className: "bg-card border-border text-foreground placeholder:text-muted-foreground text-base h-12",
                      "data-ocid": "payment.utr_input",
                      autoComplete: "off"
                    }
                  ),
                  error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-xs text-destructive flex items-center gap-1",
                      "data-ocid": "payment.field_error",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                        " ",
                        error
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Find UTR in your UPI app under payment history after transfer." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 bg-primary/5 rounded-xl p-3 border border-primary/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-primary flex-shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Your plan activates after admin verifies the payment. Usually within 24 hours." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "submit",
                    className: "w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold text-base transition-smooth hover:brightness-110 active:scale-95 shadow-elevated",
                    "data-ocid": "payment.submit_button",
                    children: "Submit Payment"
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  PaymentPage as default
};
