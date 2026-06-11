import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/store/useAppStore";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Smartphone } from "lucide-react";
import { useState } from "react";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const login = useAppStore((s) => s.login);
  const navigate = useNavigate();

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!phone.trim()) {
      setError("Mobile number is required");
      return;
    }
    if (!password) {
      setError("Password is required");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    login(phone.trim());
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-10">
      <div className="w-full max-w-[430px] mx-auto">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-elevated mb-4">
            <span className="text-primary-foreground font-display font-bold text-2xl">
              ₹
            </span>
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Fintech<span className="text-primary">Rewards</span>
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Earn daily. Grow daily.
          </p>
        </div>

        {/* Card */}
        <div className="bg-card rounded-2xl p-6 border border-border shadow-elevated">
          <h2 className="font-display font-semibold text-xl text-foreground mb-6">
            Welcome back
          </h2>

          <form onSubmit={handleLogin} className="space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground">
                Mobile Number <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <Smartphone
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setError("");
                  }}
                  className="pl-9 bg-background border-border"
                  data-ocid="login.phone_input"
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">
                Password <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  className="pr-10 bg-background border-border"
                  data-ocid="login.password_input"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p
                className="text-destructive text-sm flex items-center gap-1"
                data-ocid="login.error_state"
              >
                <span>⚠</span> {error}
              </p>
            )}

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground font-semibold h-12 rounded-xl shadow-elevated mt-2"
              data-ocid="login.submit_button"
            >
              Login
            </Button>
          </form>

          <div className="mt-5 text-center">
            <span className="text-muted-foreground text-sm">
              Don't have an account?{" "}
            </span>
            <button
              type="button"
              onClick={() => navigate({ to: "/signup" })}
              className="text-primary text-sm font-semibold hover:underline"
              data-ocid="login.signup_link"
            >
              Sign Up
            </button>
          </div>
        </div>

        <p className="text-center text-muted-foreground text-xs mt-8">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            className="text-primary hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
