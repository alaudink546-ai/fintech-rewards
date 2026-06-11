import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { Check, CircleCheck, Copy, Share2, UsersRound } from "lucide-react";
import { useState } from "react";

export default function ReferralPage() {
  const currentUser = useAppStore((s) => s.currentUser);
  const referrals = useAppStore((s) => s.referrals);
  const [copied, setCopied] = useState(false);

  const referralCode = currentUser?.phone
    ? `REF${currentUser.phone.replace(/\D/g, "").slice(-6)}`
    : "—";

  const totalReferrals = referrals.length;
  const totalEarnings = referrals
    .filter((r) => r.planActivated)
    .reduce((sum, r) => sum + r.bonusAmount, 0);

  function maskPhone(phone: string): string {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 4) return "****";
    return `+91 ****${digits.slice(-4)}`;
  }

  function copyCode() {
    navigator.clipboard.writeText(referralCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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
      desc: "Share your unique referral code with friends",
    },
    {
      step: "2",
      label: "Friend signs up",
      desc: "Friend creates an account using your referral code",
    },
    {
      step: "3",
      label: "Friend activates a plan",
      desc: "You earn a bonus instantly added to your wallet",
    },
  ];

  return (
    <Layout title="Referral">
      <div className="px-4 pt-4 pb-6 space-y-4">
        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3">
          <div
            data-ocid="referral.stats.total_referrals"
            className="bg-card rounded-2xl p-4 border border-border text-center"
          >
            <p className="font-display font-bold text-3xl text-primary">
              {totalReferrals}
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              Total Referrals
            </p>
          </div>
          <div
            data-ocid="referral.stats.total_earnings"
            className="bg-card rounded-2xl p-4 border border-border text-center"
          >
            <p className="font-display font-bold text-3xl text-accent">
              ₹{totalEarnings}
            </p>
            <p className="text-muted-foreground text-xs mt-1">Total Earnings</p>
          </div>
        </div>

        {/* Referral code card */}
        <div
          data-ocid="referral.code_card"
          className="bg-card rounded-2xl p-4 border border-primary/30 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/5 pointer-events-none" />
          <div className="relative">
            <p className="text-muted-foreground text-xs uppercase tracking-wider mb-2">
              Your Referral Code
            </p>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex-1 bg-background rounded-xl px-4 py-3 border border-border">
                <span className="font-display font-bold text-2xl text-primary tracking-widest">
                  {referralCode}
                </span>
              </div>
              <Button
                type="button"
                onClick={copyCode}
                data-ocid="referral.copy_button"
                className={cn(
                  "h-12 w-12 rounded-xl font-bold transition-all shrink-0",
                  copied
                    ? "bg-primary/20 text-primary"
                    : "bg-primary text-primary-foreground",
                )}
                aria-label={copied ? "Copied!" : "Copy referral code"}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </Button>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={shareCode}
              data-ocid="referral.share_button"
              className="w-full h-10 rounded-xl border-border font-semibold gap-2"
            >
              <Share2 size={16} />
              Share with Friends
            </Button>
          </div>
        </div>

        {/* How it works */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-display font-semibold text-foreground text-base mb-4">
            How it works
          </h3>
          <div className="space-y-4">
            {howItWorks.map((item, idx) => (
              <div key={item.step} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-primary-foreground font-bold text-xs">
                    {item.step}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-foreground font-medium text-sm">
                    {item.label}
                  </p>
                  <p className="text-muted-foreground text-xs mt-0.5">
                    {item.desc}
                  </p>
                </div>
                {idx < howItWorks.length - 1 && (
                  <div
                    className="absolute left-[1.875rem] mt-7 w-px h-4 bg-border"
                    style={{ position: "relative", display: "none" }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Referral list */}
        <div>
          <h3 className="font-display font-bold text-lg text-foreground mb-3">
            Your Referrals
          </h3>
          {referrals.length === 0 ? (
            <div
              data-ocid="referral.empty_state"
              className="bg-card rounded-2xl p-8 border border-border text-center"
            >
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                <UsersRound size={26} className="text-muted-foreground" />
              </div>
              <p className="text-foreground font-semibold text-sm">
                No referrals yet
              </p>
              <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
                Share your referral code to start earning bonuses when friends
                activate plans.
              </p>
            </div>
          ) : (
            <div data-ocid="referral.referrals_list" className="space-y-2">
              {referrals.map((ref, idx) => (
                <div
                  key={ref.id}
                  data-ocid={`referral.item.${idx + 1}`}
                  className="bg-card rounded-xl p-3 border border-border flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                    <span className="text-primary font-bold text-sm">
                      {ref.phone.replace(/\D/g, "").slice(-1) || "?"}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground font-medium text-sm truncate">
                      {maskPhone(ref.phone)}
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      {ref.activatedAt
                        ? `Activated ${new Date(ref.activatedAt).toLocaleDateString("en-IN")}`
                        : "Pending activation"}
                    </p>
                  </div>
                  <div className="text-right shrink-0 flex flex-col items-end gap-1">
                    {ref.planActivated ? (
                      <>
                        <Badge className="bg-primary/15 text-primary border-0 text-[10px] px-2 py-0 gap-1">
                          <CircleCheck size={10} />
                          Active
                        </Badge>
                        <p className="text-accent font-bold text-sm">
                          +₹{ref.bonusAmount}
                        </p>
                      </>
                    ) : (
                      <Badge className="bg-muted text-muted-foreground border-0 text-[10px] px-2 py-0">
                        Pending
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
