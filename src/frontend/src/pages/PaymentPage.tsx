import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PLANS, useAppStore } from "@/store/useAppStore";
import type { PlanId } from "@/types";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

export default function PaymentPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { planId?: string };
  const planId = (search.planId ?? "") as PlanId;
  const plan = PLANS.find((p) => p.id === planId);

  const purchasePlan = useAppStore((s) => s.purchasePlan);

  const [utr, setUtr] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [qrError, setQrError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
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

  // Plan not found guard
  if (!plan) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
        <div className="bg-card rounded-2xl p-8 max-w-sm w-full text-center border border-border">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h2 className="text-lg font-bold text-foreground mb-2">
            Plan not found
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            The selected plan could not be found. Please go back and choose a
            plan.
          </p>
          <button
            type="button"
            onClick={() => navigate({ to: "/plans" })}
            className="w-full h-11 rounded-xl bg-primary text-primary-foreground font-bold text-sm"
            data-ocid="payment.back_to_plans_button"
          >
            View Plans
          </button>
        </div>
      </div>
    );
  }

  // Success state
  if (submitted) {
    return (
      <div
        className="min-h-screen bg-background flex flex-col items-center justify-center px-4"
        data-ocid="payment.success_state"
      >
        <div className="bg-card rounded-2xl p-8 max-w-sm w-full text-center shadow-elevated border border-border">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">
            Payment Submitted!
          </h2>
          <p className="text-muted-foreground text-sm mb-1">
            Your payment for{" "}
            <span className="text-foreground font-semibold">{plan.name}</span>{" "}
            of <span className="text-primary font-bold">₹{plan.cost}</span> is
            under review.
          </p>
          <p className="text-muted-foreground text-xs mb-6">
            Your plan will be activated after admin verifies your UTR number.
            This usually takes up to 24 hours.
          </p>
          <div className="flex items-center justify-center gap-2 bg-muted/40 rounded-xl p-3 mb-6 border border-border">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">
              Payment submitted — awaiting admin verification
            </span>
          </div>
          <button
            type="button"
            className="w-full h-11 rounded-xl bg-primary text-primary-foreground font-bold text-sm transition-smooth hover:brightness-110"
            onClick={() => navigate({ to: "/dashboard" })}
            data-ocid="payment.go_home_button"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      data-ocid="payment.page"
    >
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate({ to: "/plans" })}
          className="p-2 rounded-xl hover:bg-muted/50 transition-colors"
          aria-label="Back to plans"
          data-ocid="payment.back_button"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-foreground">
            Complete Payment
          </h1>
          <p className="text-xs text-muted-foreground">
            Scan QR &amp; enter UTR to activate
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5">
        {/* Plan Summary Card */}
        <div
          className="bg-card rounded-2xl p-4 border border-primary/40 shadow-elevated"
          data-ocid="payment.plan_card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                Selected Plan
              </p>
              <p className="text-xl font-bold text-foreground">{plan.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                ₹{plan.dailyReward}/day × {plan.durationDays} days
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground mb-1">
                Amount to Pay
              </p>
              <p className="text-3xl font-black text-primary">₹{plan.cost}</p>
              <Badge variant="secondary" className="text-[10px] mt-1">
                Total ₹{plan.totalReward}
              </Badge>
            </div>
          </div>
        </div>

        {/* QR Code Section */}
        <div
          className="bg-card rounded-2xl p-5 border border-border"
          data-ocid="payment.qr_section"
        >
          <div className="flex items-center gap-2 mb-4">
            <QrCode className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">Scan &amp; Pay</h3>
          </div>

          <div className="flex flex-col items-center">
            {/* QR code — real image if uploaded, else placeholder */}
            {!qrError ? (
              <div className="bg-white rounded-2xl p-3 mb-3 shadow-md">
                <img
                  src="/assets/images/payment-qr.jpg"
                  alt="UPI Payment QR Code"
                  width={192}
                  height={192}
                  className="w-48 h-48 object-contain"
                  onError={() => setQrError(true)}
                />
              </div>
            ) : (
              /* Styled QR placeholder */
              <div className="w-52 h-52 rounded-2xl border-2 border-dashed border-primary/40 bg-muted/30 flex flex-col items-center justify-center mb-3 gap-3">
                <QrCode className="w-16 h-16 text-primary/50" />
                <div className="text-center">
                  <p className="text-sm font-bold text-foreground">
                    Scan to Pay
                  </p>
                  <p className="text-xs text-muted-foreground">₹{plan.cost}</p>
                </div>
              </div>
            )}
            <Badge variant="outline" className="text-xs">
              GPay · PhonePe · Paytm · BHIM
            </Badge>
          </div>
        </div>

        {/* Step-by-step instructions */}
        <div className="bg-muted/30 rounded-2xl p-4 border border-border">
          <h4 className="font-semibold text-foreground text-sm mb-3">
            How to pay
          </h4>
          <div className="space-y-2">
            {[
              "Open any UPI app (GPay, PhonePe, Paytm)",
              `Scan the QR code and pay ₹${plan.cost}`,
              "Copy the UTR / Transaction ID after payment",
              "Paste it below and tap Submit Payment",
            ].map((step, i) => (
              <div key={step} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                  {i + 1}
                </span>
                <p className="text-sm text-muted-foreground leading-snug">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* UTR Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
          data-ocid="payment.form"
        >
          <div className="space-y-2">
            <Label htmlFor="utr" className="text-foreground font-semibold">
              UTR / Transaction ID
            </Label>
            <Input
              id="utr"
              type="text"
              placeholder="Enter UTR number (min 8 characters)"
              value={utr}
              onChange={(e) => setUtr(e.target.value)}
              className="bg-card border-border text-foreground placeholder:text-muted-foreground text-base h-12"
              data-ocid="payment.utr_input"
              autoComplete="off"
            />
            {error && (
              <p
                className="text-xs text-destructive flex items-center gap-1"
                data-ocid="payment.field_error"
              >
                <AlertCircle size={12} /> {error}
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Find UTR in your UPI app under payment history after transfer.
            </p>
          </div>

          <div className="flex items-start gap-2 bg-primary/5 rounded-xl p-3 border border-primary/20">
            <ShieldCheck className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your plan activates after admin verifies the payment. Usually
              within 24 hours.
            </p>
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold text-base transition-smooth hover:brightness-110 active:scale-95 shadow-elevated"
            data-ocid="payment.submit_button"
          >
            Submit Payment
          </button>
        </form>
      </div>
    </div>
  );
}
