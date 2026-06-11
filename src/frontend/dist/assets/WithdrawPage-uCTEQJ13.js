import { u as useAppStore, r as reactExports, j as jsxRuntimeExports } from "./index-BdpmrQjP.js";
import { L as Layout, W as Wallet } from "./Layout-Br40LgIj.js";
import { B as Badge } from "./badge-DQWs2Xd6.js";
import { B as Button } from "./button-sLMmNhLL.js";
import { L as Label, I as Input } from "./label-T-F0mK32.js";
import { c as createLucideIcon, a as cn } from "./createLucideIcon-fBJSAEJL.js";
import { C as CircleCheck } from "./circle-check-Ba9AbSJN.js";
import { Q as QrCode } from "./qr-code-DVar-xcl.js";
import { C as Clock } from "./clock-B02lY3d-.js";
import { C as CreditCard } from "./credit-card-B_xB1cFD.js";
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
  ["path", { d: "M17 7 7 17", key: "15tmo1" }],
  ["path", { d: "M17 17H7V7", key: "1org7z" }]
];
const ArrowDownLeft = createLucideIcon("arrow-down-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M6 12h.01M18 12h.01", key: "113zkx" }]
];
const Banknote = createLucideIcon("banknote", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
const QUICK_AMOUNTS = [100, 500, 1e3];
const METHOD_TABS = [
  { id: "upi", label: "UPI", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 14 }) },
  { id: "qr", label: "QR Code", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { size: 14 }) },
  { id: "bank", label: "Bank", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Banknote, { size: 14 }) }
];
function statusBadge(status) {
  if (status === "approved")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-emerald-500/20 text-emerald-400 border-0 text-xs", children: "Approved" });
  if (status === "rejected")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-destructive/20 text-destructive border-0 text-xs", children: "Rejected" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent/20 text-accent border-0 text-xs", children: "Pending" });
}
function WithdrawPage() {
  const walletBalance = useAppStore((s) => s.walletBalance);
  const transactions = useAppStore((s) => s.transactions);
  const requestWithdrawal = useAppStore((s) => s.requestWithdrawal);
  const withdrawals = transactions.filter((t) => t.type === "withdrawal");
  const [amount, setAmount] = reactExports.useState("");
  const [method, setMethod] = reactExports.useState("upi");
  const [upiId, setUpiId] = reactExports.useState("");
  const [accountNo, setAccountNo] = reactExports.useState("");
  const [ifscCode, setIfscCode] = reactExports.useState("");
  const [holderName, setHolderName] = reactExports.useState("");
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const numAmount = Number.parseFloat(amount);
  function getPaymentDetail() {
    if (method === "upi") return upiId.trim();
    if (method === "qr") return upiId.trim();
    return holderName.trim();
  }
  const isValid = !Number.isNaN(numAmount) && numAmount >= 100 && numAmount <= walletBalance && getPaymentDetail().length > 0;
  function handleSubmit(e) {
    e.preventDefault();
    if (numAmount < 100) {
      setError("Minimum withdrawal amount is ₹100");
      return;
    }
    if (numAmount > walletBalance) {
      setError("Amount exceeds available wallet balance");
      return;
    }
    if (!getPaymentDetail()) {
      setError("Please fill in your payment details");
      return;
    }
    const desc = method === "upi" || method === "qr" ? `Withdrawal via UPI – ${upiId}` : `Withdrawal via Bank – ${holderName} / ${accountNo}`;
    requestWithdrawal(numAmount, desc);
    setSubmitted(true);
    setError("");
  }
  function handleNewRequest() {
    setSubmitted(false);
    setAmount("");
    setUpiId("");
    setAccountNo("");
    setIfscCode("");
    setHolderName("");
    setError("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Withdraw", showBack: true, backTo: "/wallet", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-24 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "withdraw.balance_card",
        className: "bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-4 border border-primary/20 flex items-center gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { size: 20, className: "text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Available Balance" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-2xl text-foreground", children: [
              "₹",
              walletBalance.toLocaleString("en-IN")
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-accent/10 rounded-xl px-4 py-3 border border-accent/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-xs font-medium", children: "⚠️ Minimum withdrawal ₹100 · Processing time 24–48 hours" }) }),
    submitted && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "withdraw.success_state",
        className: "bg-card rounded-2xl p-6 border border-border text-center space-y-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 48, className: "text-emerald-400 mx-auto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Withdrawal Request Submitted!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm leading-relaxed", children: [
            "Withdrawal request submitted successfully.",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "Admin will process within 24-48 hours." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              onClick: handleNewRequest,
              "data-ocid": "withdraw.new_request_button",
              className: "w-full h-11 rounded-xl bg-primary text-primary-foreground font-semibold mt-2",
              children: "New Withdrawal Request"
            }
          )
        ]
      }
    ),
    !submitted && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "amount",
            className: "text-foreground text-sm mb-2 block",
            children: "Withdrawal Amount (₹)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "amount",
            type: "number",
            placeholder: "Enter amount",
            value: amount,
            onChange: (e) => {
              setAmount(e.target.value);
              setError("");
            },
            className: "bg-background border-border text-lg h-12",
            "data-ocid": "withdraw.amount_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mt-2", children: QUICK_AMOUNTS.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              setAmount(String(a));
              setError("");
            },
            "data-ocid": `withdraw.quick_${a}_button`,
            className: cn(
              "flex-1 py-2 rounded-xl border text-sm font-semibold transition-smooth",
              amount === String(a) ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/40"
            ),
            children: [
              "₹",
              a
            ]
          },
          a
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-foreground text-sm mb-2 block", children: "Payment Method" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: METHOD_TABS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              setMethod(m.id);
              setError("");
            },
            "data-ocid": `withdraw.method_${m.id}_tab`,
            className: cn(
              "flex-1 py-2.5 rounded-xl border text-xs font-semibold transition-smooth flex items-center justify-center gap-1.5",
              method === m.id ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/40"
            ),
            children: [
              m.icon,
              m.label
            ]
          },
          m.id
        )) })
      ] }),
      method === "upi" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            htmlFor: "upi",
            className: "text-foreground text-sm mb-2 block",
            children: "UPI ID"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "upi",
            placeholder: "yourname@paytm / @gpay / @upi",
            value: upiId,
            onChange: (e) => setUpiId(e.target.value),
            className: "bg-background border-border",
            "data-ocid": "withdraw.upi_input"
          }
        )
      ] }),
      method === "qr" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-5 border border-border text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-28 h-28 mx-auto rounded-xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { size: 56, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-2", children: "Upload your UPI QR code or enter UPI ID below" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Your UPI ID (after scanning)",
            value: upiId,
            onChange: (e) => setUpiId(e.target.value),
            className: "bg-background border-border",
            "data-ocid": "withdraw.qr_upi_input"
          }
        )
      ] }),
      method === "bank" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Account Holder Name",
            value: holderName,
            onChange: (e) => setHolderName(e.target.value),
            className: "bg-background border-border",
            "data-ocid": "withdraw.holder_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Account Number",
            value: accountNo,
            onChange: (e) => setAccountNo(e.target.value),
            className: "bg-background border-border",
            "data-ocid": "withdraw.account_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "IFSC Code",
            value: ifscCode,
            onChange: (e) => setIfscCode(e.target.value),
            className: "bg-background border-border uppercase",
            "data-ocid": "withdraw.ifsc_input"
          }
        )
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "withdraw.error_state",
          className: "flex items-center gap-2 bg-destructive/10 border border-destructive/20 rounded-xl px-3 py-2.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 14, className: "text-destructive shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-sm", children: error })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          "data-ocid": "withdraw.submit_button",
          disabled: !isValid,
          className: "w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold shadow-elevated disabled:opacity-50",
          children: "Request Withdrawal"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground", children: "Withdrawal History" }),
      withdrawals.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "withdraw.empty_state",
          className: "bg-card rounded-2xl p-6 border border-border text-center space-y-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ArrowDownLeft,
              {
                size: 32,
                className: "text-muted-foreground mx-auto"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium text-sm", children: "No withdrawals yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Your withdrawal requests will appear here." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: withdrawals.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `withdraw.item.${i + 1}`,
          className: "bg-card rounded-2xl p-4 border border-border flex items-center gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-muted flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 16, className: "text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground text-sm font-medium truncate", children: tx.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: new Date(tx.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0 space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground font-bold text-sm", children: [
                "₹",
                tx.amount.toLocaleString("en-IN")
              ] }),
              statusBadge(tx.status)
            ] })
          ]
        },
        tx.id
      )) })
    ] })
  ] }) });
}
export {
  WithdrawPage as default
};
