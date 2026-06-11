import { u as useAppStore, j as jsxRuntimeExports } from "./index-BdpmrQjP.js";
import { L as Layout, B as Bell } from "./Layout-Br40LgIj.js";
import { B as Button } from "./button-sLMmNhLL.js";
import { c as createLucideIcon, a as cn } from "./createLucideIcon-fBJSAEJL.js";
import { T as TrendingUp } from "./trending-up-6mF5XH5X.js";
import { S as Sparkles } from "./sparkles-FR7OARM4.js";
import { C as Check } from "./check-Cwavu6WL.js";
import "./user-DVGlYw_N.js";
import "./arrow-left-BjuW75wG.js";
import "./index-C1Z5ug9m.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
function NotificationsPage() {
  const notifications = useAppStore((s) => s.notifications);
  const markRead = useAppStore((s) => s.markNotificationRead);
  const markAll = useAppStore((s) => s.markAllNotificationsRead);
  const unread = notifications.filter((n) => !n.isRead).length;
  function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  function getTypeIcon(type) {
    switch (type) {
      case "plan":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 18, className: "text-primary" });
      case "referral":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 18, className: "text-accent" });
      case "reward":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 18, className: "text-emerald-400" });
      case "withdrawal":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { size: 18, className: "text-destructive" });
      default:
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 18, className: "text-muted-foreground" });
    }
  }
  function getIconBg(type) {
    switch (type) {
      case "plan":
        return "bg-primary/15";
      case "referral":
        return "bg-accent/15";
      case "reward":
        return "bg-emerald-500/15";
      case "withdrawal":
        return "bg-destructive/15";
      default:
        return "bg-muted";
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Notifications", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-4 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 16, className: "text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: unread > 0 ? `${unread} unread` : "All caught up" })
      ] }),
      unread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          onClick: markAll,
          "data-ocid": "notifications.mark_all_button",
          className: "text-primary text-xs font-semibold flex items-center gap-1 h-8 px-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { size: 13 }),
            " Mark all read"
          ]
        }
      )
    ] }),
    notifications.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "notifications.empty_state",
        className: "bg-card rounded-2xl p-10 border border-border text-center mt-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 32, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold text-base", children: "No notifications yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2 leading-relaxed", children: "We'll notify you about plan activations, rewards, and withdrawals here." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "notifications.list", className: "space-y-2", children: notifications.map((notif, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": `notifications.item.${idx + 1}`,
        onClick: () => markRead(notif.id),
        className: cn(
          "w-full text-left bg-card rounded-xl p-3 border transition-colors duration-200 cursor-pointer active:scale-[0.99]",
          notif.isRead ? "border-border" : "border-primary/30 bg-primary/5"
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                getIconBg(notif.type)
              ),
              children: getTypeIcon(notif.type)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: cn(
                    "text-sm leading-snug",
                    notif.isRead ? "font-normal text-muted-foreground" : "font-semibold text-foreground"
                  ),
                  children: notif.title
                }
              ),
              !notif.isRead && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5 line-clamp-2", children: notif.message }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-[10px] mt-1", children: formatDate(notif.createdAt) })
          ] })
        ] })
      },
      notif.id
    )) })
  ] }) });
}
export {
  NotificationsPage as default
};
