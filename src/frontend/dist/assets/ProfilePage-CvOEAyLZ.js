import { u as useAppStore, a as useNavigate, r as reactExports, P as PLANS, j as jsxRuntimeExports } from "./index-BdpmrQjP.js";
import { L as Layout } from "./Layout-Br40LgIj.js";
import { B as Badge } from "./badge-DQWs2Xd6.js";
import { B as Button } from "./button-sLMmNhLL.js";
import { L as Label, I as Input } from "./label-T-F0mK32.js";
import { c as createLucideIcon, a as cn } from "./createLucideIcon-fBJSAEJL.js";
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
const __iconNode$2 = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$1);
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
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
function ProfilePage() {
  var _a, _b, _c;
  const currentUser = useAppStore((s) => s.currentUser);
  const updateProfile = useAppStore((s) => s.updateProfile);
  const setAvatar = useAppStore((s) => s.setAvatar);
  const logout = useAppStore((s) => s.logout);
  const activePlan = useAppStore((s) => s.activePlan);
  const isDarkMode = useAppStore((s) => s.isDarkMode);
  const toggleDarkMode = useAppStore((s) => s.toggleDarkMode);
  const navigate = useNavigate();
  const [editing, setEditing] = reactExports.useState(false);
  const [name, setName] = reactExports.useState((currentUser == null ? void 0 : currentUser.name) ?? "");
  const [email, setEmail] = reactExports.useState((currentUser == null ? void 0 : currentUser.email) ?? "");
  const [pendingAvatar, setPendingAvatar] = reactExports.useState(null);
  const fileRef = reactExports.useRef(null);
  const currentPlan = PLANS.find((p) => p.id === activePlan);
  const displayName = ((_a = currentUser == null ? void 0 : currentUser.name) == null ? void 0 : _a.trim()) || "";
  const avatarInitial = ((_b = currentUser == null ? void 0 : currentUser.phone) == null ? void 0 : _b[0]) || "#";
  function openEdit() {
    setName((currentUser == null ? void 0 : currentUser.name) ?? "");
    setEmail((currentUser == null ? void 0 : currentUser.email) ?? "");
    setPendingAvatar(null);
    setEditing(true);
  }
  function saveProfile() {
    updateProfile({ name: name.trim(), email: email.trim() });
    if (pendingAvatar) setAvatar(pendingAvatar);
    setEditing(false);
  }
  function cancelEdit() {
    setPendingAvatar(null);
    setEditing(false);
  }
  function handleLogout() {
    logout();
    navigate({ to: "/login" });
  }
  function handleAvatarChange(e) {
    var _a2;
    const file = (_a2 = e.target.files) == null ? void 0 : _a2[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      var _a3;
      const base64 = (_a3 = ev.target) == null ? void 0 : _a3.result;
      if (base64) setPendingAvatar(base64);
    };
    reader.readAsDataURL(file);
  }
  const displayAvatar = pendingAvatar ?? (currentUser == null ? void 0 : currentUser.avatarBase64);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Profile", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-4 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "profile.info_card",
        className: "bg-card rounded-2xl p-5 border border-border text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative inline-block mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center overflow-hidden", children: displayAvatar ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: displayAvatar,
              alt: "Profile",
              className: "w-full h-full object-cover"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-3xl text-primary", children: avatarInitial }) }) }),
          editing ? (
            /* ── Edit form ── */
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      var _a2;
                      return (_a2 = fileRef.current) == null ? void 0 : _a2.click();
                    },
                    "data-ocid": "profile.avatar_upload_button",
                    className: "flex items-center gap-2 px-4 py-2 rounded-xl bg-muted border border-border text-sm font-medium text-foreground hover:bg-muted/70 transition-smooth",
                    "aria-label": "Change profile photo",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { size: 15, className: "text-primary" }),
                      pendingAvatar ? "Photo selected ✓" : "Change Photo"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    ref: fileRef,
                    type: "file",
                    accept: "image/*",
                    onChange: handleAvatarChange,
                    className: "hidden",
                    "data-ocid": "profile.avatar_file_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-foreground text-xs", children: "Full Name (optional)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: name,
                    onChange: (e) => setName(e.target.value),
                    placeholder: "Enter your name",
                    className: "bg-background border-border mt-1",
                    "data-ocid": "profile.name_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-foreground text-xs", children: "Email Address (optional)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "email",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    placeholder: "Enter your email",
                    className: "bg-background border-border mt-1",
                    "data-ocid": "profile.email_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-foreground text-xs", children: "Mobile Number" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: (currentUser == null ? void 0 : currentUser.phone) ?? "",
                    readOnly: true,
                    disabled: true,
                    className: "bg-background border-border mt-1 opacity-60 cursor-not-allowed",
                    "data-ocid": "profile.phone_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1", children: "Mobile number cannot be changed." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    onClick: saveProfile,
                    "data-ocid": "profile.save_button",
                    className: "flex-1 bg-primary text-primary-foreground rounded-xl font-bold",
                    children: "Save"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: cancelEdit,
                    "data-ocid": "profile.cancel_button",
                    className: "flex-1 rounded-xl border-border",
                    children: "Cancel"
                  }
                )
              ] })
            ] })
          ) : (
            /* ── Display view ── */
            /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              displayName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg text-foreground leading-tight", children: displayName }),
              (currentUser == null ? void 0 : currentUser.phone) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: cn(
                    "text-foreground text-sm mt-0.5",
                    displayName ? "text-muted-foreground" : "font-semibold text-base"
                  ),
                  children: currentUser.phone
                }
              ),
              ((_c = currentUser == null ? void 0 : currentUser.email) == null ? void 0 : _c.trim()) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5", children: currentUser.email }),
              currentPlan && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "mt-2 bg-primary/20 text-primary border-primary/30", children: [
                currentPlan.name,
                " Plan"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: openEdit,
                  "data-ocid": "profile.edit_button",
                  className: "mt-3 flex items-center gap-1 text-primary text-sm font-semibold mx-auto hover:opacity-80 transition-smooth",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 14 }),
                    " Edit Profile"
                  ]
                }
              )
            ] })
          )
        ]
      }
    ),
    (currentUser == null ? void 0 : currentUser.phone) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl p-3 border border-border flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Referral Code" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-primary tracking-widest", children: [
          "REF",
          currentUser.phone.replace(/\D/g, "").slice(-6)
        ] })
      ] }),
      currentPlan && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-primary/20", children: currentPlan.name })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs font-semibold uppercase tracking-wider px-4 pt-3 pb-1", children: "Settings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: toggleDarkMode,
          "data-ocid": "profile.theme_toggle",
          className: "w-full flex items-center gap-3 px-4 py-3 text-left border-b border-border transition-smooth hover:bg-muted/40",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: isDarkMode ? "☀️" : "🌙" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-foreground font-medium text-sm", children: isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, className: "text-muted-foreground" })
          ]
        }
      ),
      [
        { label: "My Plans", icon: "📄", to: "/plans" },
        { label: "Wallet", icon: "💰", to: "/wallet" },
        { label: "Referral", icon: "👥", to: "/referral" },
        { label: "Withdraw", icon: "💸", to: "/withdraw" },
        { label: "Notifications", icon: "🔔", to: "/notifications" }
      ].map((item, idx, arr) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: item.to }),
          "data-ocid": `profile.menu.item.${idx + 1}`,
          className: cn(
            "w-full flex items-center gap-3 px-4 py-3 text-left transition-smooth hover:bg-muted/40",
            idx < arr.length - 1 ? "border-b border-border" : ""
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: item.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-foreground font-medium text-sm", children: item.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, className: "text-muted-foreground" })
          ]
        },
        item.label
      ))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        variant: "outline",
        onClick: handleLogout,
        "data-ocid": "profile.logout_button",
        className: "w-full h-12 rounded-xl border-destructive/40 text-destructive font-bold flex items-center gap-2 hover:bg-destructive/10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 16 }),
          " Logout"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-muted-foreground text-xs pb-2", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      ". Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
          className: "text-primary",
          target: "_blank",
          rel: "noreferrer",
          children: "caffeine.ai"
        }
      )
    ] })
  ] }) });
}
export {
  ProfilePage as default
};
