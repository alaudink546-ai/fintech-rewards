import { b as useRouterState, u as useAppStore, j as jsxRuntimeExports, L as Link, a as useNavigate, r as reactExports } from "./index-BdpmrQjP.js";
import { c as createLucideIcon, a as cn } from "./createLucideIcon-fBJSAEJL.js";
import { U as User } from "./user-DVGlYw_N.js";
import { A as ArrowLeft } from "./arrow-left-BjuW75wG.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
];
const Moon = createLucideIcon("moon", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
];
const Sun = createLucideIcon("sun", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode$1);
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
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
];
const Wallet = createLucideIcon("wallet", __iconNode);
const NAV_TABS = [
  { to: "/dashboard", icon: House, label: "Home", ocid: "nav.home_link" },
  { to: "/wallet", icon: Wallet, label: "Wallet", ocid: "nav.wallet_link" },
  {
    to: "/referral",
    icon: Users,
    label: "Referral",
    ocid: "nav.referral_link"
  },
  { to: "/profile", icon: User, label: "Profile", ocid: "nav.profile_link" }
];
function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const unread = useAppStore(
    (s) => s.notifications.filter((n) => !n.isRead).length
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "nav",
    {
      "data-ocid": "bottom_nav",
      className: "fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-card border-t border-border z-50",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-around px-1 py-1.5", children: [
        NAV_TABS.map(({ to, icon: Icon, label, ocid }) => {
          const active = pathname === to;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to,
              "data-ocid": ocid,
              className: "flex flex-col items-center gap-0.5 min-w-[56px] py-1 px-2 rounded-xl transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: cn(
                      "w-9 h-9 flex items-center justify-center rounded-xl transition-smooth",
                      active ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                    ),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: cn(
                      "text-[10px] font-medium leading-none",
                      active ? "text-primary" : "text-muted-foreground"
                    ),
                    children: label
                  }
                )
              ]
            },
            to
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/notifications",
            "data-ocid": "nav.notifications_link",
            className: "flex flex-col items-center gap-0.5 min-w-[56px] py-1 px-2 rounded-xl transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: cn(
                    "w-9 h-9 flex items-center justify-center rounded-xl transition-smooth relative",
                    pathname === "/notifications" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                  ),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 20 }),
                    unread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 min-w-[16px] h-4 bg-destructive text-destructive-foreground text-[9px] font-bold rounded-full flex items-center justify-center px-0.5", children: unread > 9 ? "9+" : unread })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "text-[10px] font-medium leading-none",
                    pathname === "/notifications" ? "text-primary" : "text-muted-foreground"
                  ),
                  children: "Alerts"
                }
              )
            ]
          }
        )
      ] })
    }
  );
}
const MAIN_TABS = [
  "/dashboard",
  "/wallet",
  "/referral",
  "/profile",
  "/notifications"
];
function Header({ title, showBack: showBackProp, backTo }) {
  const isDarkMode = useAppStore((s) => s.isDarkMode);
  const toggleDarkMode = useAppStore((s) => s.toggleDarkMode);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const isMainTab = MAIN_TABS.includes(pathname);
  const showBack = showBackProp !== void 0 ? showBackProp : !isMainTab;
  function handleBack() {
    if (backTo) {
      navigate({ to: backTo });
    } else {
      window.history.back();
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "header",
    {
      "data-ocid": "app_header",
      className: "sticky top-0 z-40 w-full bg-card border-b border-border shadow-subtle",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 h-14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
          showBack ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "header.back_link",
              onClick: handleBack,
              className: "inline-flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-smooth -ml-1",
              "aria-label": "Go back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 20 })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-elevated flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground font-display font-bold text-sm", children: "₹" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-foreground text-base tracking-tight", children: [
              "Fintech",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Rewards" })
            ] })
          ] }),
          title && /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-base font-display font-semibold text-foreground truncate", children: title })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "header.theme_toggle",
            onClick: toggleDarkMode,
            className: "inline-flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-smooth",
            "aria-label": isDarkMode ? "Switch to light mode" : "Switch to dark mode",
            children: isDarkMode ? /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { size: 18 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { size: 18 })
          }
        ) })
      ] })
    }
  );
}
function Layout({
  children,
  hideNav = false,
  title,
  showBack,
  backTo
}) {
  const isDarkMode = useAppStore((s) => s.isDarkMode);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  reactExports.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-muted/10 flex flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto w-full max-w-[430px] min-h-screen flex flex-col bg-background shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, { title, showBack, backTo }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 overflow-y-auto pb-20", children }),
    !hideNav && isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {})
  ] }) });
}
export {
  Bell as B,
  Layout as L,
  Users as U,
  Wallet as W
};
