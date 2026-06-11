import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { PLANS, useAppStore } from "@/store/useAppStore";
import { useNavigate } from "@tanstack/react-router";
import { Camera, ChevronRight, Edit2, LogOut } from "lucide-react";
import { useRef, useState } from "react";

export default function ProfilePage() {
  const currentUser = useAppStore((s) => s.currentUser);
  const updateProfile = useAppStore((s) => s.updateProfile);
  const setAvatar = useAppStore((s) => s.setAvatar);
  const logout = useAppStore((s) => s.logout);
  const activePlan = useAppStore((s) => s.activePlan);
  const isDarkMode = useAppStore((s) => s.isDarkMode);
  const toggleDarkMode = useAppStore((s) => s.toggleDarkMode);
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name ?? "");
  const [email, setEmail] = useState(currentUser?.email ?? "");
  const [pendingAvatar, setPendingAvatar] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const currentPlan = PLANS.find((p) => p.id === activePlan);
  const displayName = currentUser?.name?.trim() || "";
  const avatarInitial = currentUser?.phone?.[0] || "#";

  function openEdit() {
    setName(currentUser?.name ?? "");
    setEmail(currentUser?.email ?? "");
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

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const base64 = ev.target?.result as string;
      if (base64) setPendingAvatar(base64);
    };
    reader.readAsDataURL(file);
  }

  const displayAvatar = pendingAvatar ?? currentUser?.avatarBase64;

  return (
    <Layout title="Profile">
      <div className="px-4 pt-4 pb-4 space-y-4">
        {/* Profile card */}
        <div
          data-ocid="profile.info_card"
          className="bg-card rounded-2xl p-5 border border-border text-center"
        >
          {/* Avatar */}
          <div className="relative inline-block mb-3">
            <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center overflow-hidden">
              {displayAvatar ? (
                <img
                  src={displayAvatar}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display font-bold text-3xl text-primary">
                  {avatarInitial}
                </span>
              )}
            </div>
          </div>

          {editing ? (
            /* ── Edit form ── */
            <div className="space-y-3 text-left">
              {/* Photo upload inside edit form */}
              <div className="flex flex-col items-center gap-2 mb-1">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  data-ocid="profile.avatar_upload_button"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted border border-border text-sm font-medium text-foreground hover:bg-muted/70 transition-smooth"
                  aria-label="Change profile photo"
                >
                  <Camera size={15} className="text-primary" />
                  {pendingAvatar ? "Photo selected ✓" : "Change Photo"}
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                  data-ocid="profile.avatar_file_input"
                />
              </div>

              <div>
                <Label className="text-foreground text-xs">
                  Full Name (optional)
                </Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="bg-background border-border mt-1"
                  data-ocid="profile.name_input"
                />
              </div>
              <div>
                <Label className="text-foreground text-xs">
                  Email Address (optional)
                </Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="bg-background border-border mt-1"
                  data-ocid="profile.email_input"
                />
              </div>
              <div>
                <Label className="text-foreground text-xs">Mobile Number</Label>
                <Input
                  value={currentUser?.phone ?? ""}
                  readOnly
                  disabled
                  className="bg-background border-border mt-1 opacity-60 cursor-not-allowed"
                  data-ocid="profile.phone_input"
                />
                <p className="text-muted-foreground text-xs mt-1">
                  Mobile number cannot be changed.
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={saveProfile}
                  data-ocid="profile.save_button"
                  className="flex-1 bg-primary text-primary-foreground rounded-xl font-bold"
                >
                  Save
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={cancelEdit}
                  data-ocid="profile.cancel_button"
                  className="flex-1 rounded-xl border-border"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            /* ── Display view ── */
            <>
              {/* Name above phone — only if set */}
              {displayName && (
                <p className="font-display font-bold text-lg text-foreground leading-tight">
                  {displayName}
                </p>
              )}
              {/* Phone always shown */}
              {currentUser?.phone && (
                <p
                  className={cn(
                    "text-foreground text-sm mt-0.5",
                    displayName
                      ? "text-muted-foreground"
                      : "font-semibold text-base",
                  )}
                >
                  {currentUser.phone}
                </p>
              )}
              {/* Email below phone — only if set */}
              {currentUser?.email?.trim() && (
                <p className="text-muted-foreground text-xs mt-0.5">
                  {currentUser.email}
                </p>
              )}
              {currentPlan && (
                <Badge className="mt-2 bg-primary/20 text-primary border-primary/30">
                  {currentPlan.name} Plan
                </Badge>
              )}
              <button
                type="button"
                onClick={openEdit}
                data-ocid="profile.edit_button"
                className="mt-3 flex items-center gap-1 text-primary text-sm font-semibold mx-auto hover:opacity-80 transition-smooth"
              >
                <Edit2 size={14} /> Edit Profile
              </button>
            </>
          )}
        </div>

        {/* Referral code */}
        {currentUser?.phone && (
          <div className="bg-card rounded-xl p-3 border border-border flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-xs">Referral Code</p>
              <p className="font-display font-bold text-primary tracking-widest">
                REF{currentUser.phone.replace(/\D/g, "").slice(-6)}
              </p>
            </div>
            {currentPlan && (
              <Badge className="bg-primary/10 text-primary border-primary/20">
                {currentPlan.name}
              </Badge>
            )}
          </div>
        )}

        {/* Settings */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider px-4 pt-3 pb-1">
            Settings
          </p>
          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleDarkMode}
            data-ocid="profile.theme_toggle"
            className="w-full flex items-center gap-3 px-4 py-3 text-left border-b border-border transition-smooth hover:bg-muted/40"
          >
            <span className="text-xl">{isDarkMode ? "☀️" : "🌙"}</span>
            <span className="flex-1 text-foreground font-medium text-sm">
              {isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            </span>
            <ChevronRight size={16} className="text-muted-foreground" />
          </button>
          {/* Navigation shortcuts */}
          {[
            { label: "My Plans", icon: "📄", to: "/plans" },
            { label: "Wallet", icon: "💰", to: "/wallet" },
            { label: "Referral", icon: "👥", to: "/referral" },
            { label: "Withdraw", icon: "💸", to: "/withdraw" },
            { label: "Notifications", icon: "🔔", to: "/notifications" },
          ].map((item, idx, arr) => (
            <button
              type="button"
              key={item.label}
              onClick={() => navigate({ to: item.to })}
              data-ocid={`profile.menu.item.${idx + 1}`}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-left transition-smooth hover:bg-muted/40",
                idx < arr.length - 1 ? "border-b border-border" : "",
              )}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="flex-1 text-foreground font-medium text-sm">
                {item.label}
              </span>
              <ChevronRight size={16} className="text-muted-foreground" />
            </button>
          ))}
        </div>

        {/* Logout */}
        <Button
          type="button"
          variant="outline"
          onClick={handleLogout}
          data-ocid="profile.logout_button"
          className="w-full h-12 rounded-xl border-destructive/40 text-destructive font-bold flex items-center gap-2 hover:bg-destructive/10"
        >
          <LogOut size={16} /> Logout
        </Button>

        <p className="text-center text-muted-foreground text-xs pb-2">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            className="text-primary"
            target="_blank"
            rel="noreferrer"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </Layout>
  );
}
