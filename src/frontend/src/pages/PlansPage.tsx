import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PLANS, useAppStore } from "@/store/useAppStore";
import { useNavigate } from "@tanstack/react-router";
import { Check, Zap } from "lucide-react";

export default function PlansPage() {
  const activePlan = useAppStore((s) => s.activePlan);
  const navigate = useNavigate();

  return (
    <Layout title="Membership Plans" showBack backTo="/dashboard">
      <div className="px-4 pt-4 pb-6 space-y-5">
        <p className="text-muted-foreground text-sm leading-relaxed">
          Choose a plan and start earning daily rewards. Payment is verified
          before activation.
        </p>

        <div className="space-y-3">
          {PLANS.map((plan, idx) => {
            const isActive = activePlan === plan.id;
            const isPopular = plan.id === "D";

            return (
              <div
                key={plan.id}
                data-ocid={`plans.plan_card.${idx + 1}`}
                className={cn(
                  "bg-card rounded-2xl border transition-smooth relative overflow-hidden",
                  isActive
                    ? "border-primary shadow-elevated"
                    : isPopular
                      ? "border-accent/50"
                      : "border-border",
                )}
              >
                {/* Active / Popular badge strip */}
                {isActive && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-bl-xl flex items-center gap-1">
                    <Check size={10} /> ACTIVE
                  </div>
                )}
                {isPopular && !isActive && (
                  <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-[10px] font-bold px-3 py-1 rounded-bl-xl">
                    POPULAR
                  </div>
                )}

                <div className="p-4">
                  {/* Header row */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p
                        className={cn(
                          "text-xs font-bold uppercase tracking-widest mb-1",
                          isActive
                            ? "text-primary"
                            : plan.id === "E"
                              ? "text-accent"
                              : plan.id === "D"
                                ? "text-primary"
                                : "text-muted-foreground",
                        )}
                      >
                        {plan.name}
                      </p>
                      <div className="flex items-baseline gap-1">
                        <span className="font-display font-bold text-3xl text-foreground">
                          ₹{plan.cost}
                        </span>
                        <span className="text-muted-foreground text-sm">
                          / month
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-muted-foreground text-xs mb-0.5">
                        Daily Reward
                      </p>
                      <p className="font-display font-bold text-2xl text-primary">
                        ₹{plan.dailyReward}
                      </p>
                      <p className="text-muted-foreground text-xs">per day</p>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {[
                      { label: "Daily", value: `₹${plan.dailyReward}` },
                      { label: "Duration", value: `${plan.durationDays}d` },
                      { label: "Total", value: `₹${plan.totalReward}` },
                    ].map(({ label, value }) => (
                      <div
                        key={label}
                        className="bg-muted/40 rounded-xl p-2.5 text-center"
                      >
                        <p className="text-muted-foreground text-[10px] uppercase tracking-wide mb-0.5">
                          {label}
                        </p>
                        <p className="font-bold text-foreground text-sm">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="mb-4 space-y-1.5">
                    {[
                      `₹${plan.dailyReward}/day daily reward`,
                      `${plan.durationDays} days plan duration`,
                      `Total ₹${plan.totalReward} earnings`,
                    ].map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Check size={10} className="text-primary" />
                        </div>
                        <span className="text-muted-foreground text-sm">
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    type="button"
                    onClick={() =>
                      navigate({
                        to: "/payment",
                        search: { planId: plan.id },
                      })
                    }
                    disabled={isActive}
                    data-ocid={`plans.select_button.${idx + 1}`}
                    className={cn(
                      "w-full h-11 rounded-xl font-bold text-sm transition-smooth flex items-center justify-center gap-2",
                      isActive
                        ? "bg-primary/20 text-primary cursor-default"
                        : "bg-primary text-primary-foreground shadow-elevated hover:brightness-110 active:scale-95",
                    )}
                  >
                    {isActive ? (
                      <>
                        <Check size={14} /> Current Plan
                      </>
                    ) : (
                      <>
                        <Zap size={14} /> Select — ₹{plan.cost}
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
