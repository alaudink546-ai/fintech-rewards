import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import type { Transaction } from "@/types";
import {
  ArrowDownLeft,
  Banknote,
  CheckCircle2,
  Clock,
  CreditCard,
  QrCode,
  Wallet,
  XCircle,
} from "lucide-react";
import { useState } from "react";

const QUICK_AMOUNTS = [100, 500, 1000];

type PayMethod = "upi" | "qr" | "bank";

const METHOD_TABS: { id: PayMethod; label: string; icon: React.ReactNode }[] = [
  { id: "upi", label: "UPI", icon: <CreditCard size={14} /> },
  { id: "qr", label: "QR Code", icon: <QrCode size={14} /> },
  { id: "bank", label: "Bank", icon: <Banknote size={14} /> },
];

function statusBadge(status: Transaction["status"]) {
  if (status === "approved")
    return (
      <Badge className="bg-emerald-500/20 text-emerald-400 border-0 text-xs">
        Approved
      </Badge>
    );
  if (status === "rejected")
    return (
      <Badge className="bg-destructive/20 text-destructive border-0 text-xs">
        Rejected
      </Badge>
    );
  return (
    <Badge className="bg-accent/20 text-accent border-0 text-xs">Pending</Badge>
  );
}

export default function WithdrawPage() {
  const walletBalance = useAppStore((s) => s.walletBalance);
  const transactions = useAppStore((s) => s.transactions);
  const requestWithdrawal = useAppStore((s) => s.requestWithdrawal);

  const withdrawals = transactions.filter((t) => t.type === "withdrawal");

  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<PayMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [accountNo, setAccountNo] = useState("");
  const [ifscCode, setIfscCode] = useState("");
  const [holderName, setHolderName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const numAmount = Number.parseFloat(amount);

  function getPaymentDetail() {
    if (method === "upi") return upiId.trim();
    if (method === "qr") return upiId.trim();
    return holderName.trim();
  }

  const isValid =
    !Number.isNaN(numAmount) &&
    numAmount >= 100 &&
    numAmount <= walletBalance &&
    getPaymentDetail().length > 0;

  function handleSubmit(e: React.FormEvent) {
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
    const desc =
      method === "upi" || method === "qr"
        ? `Withdrawal via UPI – ${upiId}`
        : `Withdrawal via Bank – ${holderName} / ${accountNo}`;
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

  return (
    <Layout title="Withdraw" showBack backTo="/wallet">
      <div className="px-4 pt-4 pb-24 space-y-5">
        {/* Balance card */}
        <div
          data-ocid="withdraw.balance_card"
          className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-4 border border-primary/20 flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
            <Wallet size={20} className="text-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-muted-foreground text-xs">Available Balance</p>
            <p className="font-display font-bold text-2xl text-foreground">
              ₹{walletBalance.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        {/* Notice */}
        <div className="bg-accent/10 rounded-xl px-4 py-3 border border-accent/20">
          <p className="text-accent text-xs font-medium">
            ⚠️ Minimum withdrawal ₹100 · Processing time 24–48 hours
          </p>
        </div>

        {/* Success state */}
        {submitted && (
          <div
            data-ocid="withdraw.success_state"
            className="bg-card rounded-2xl p-6 border border-border text-center space-y-3"
          >
            <CheckCircle2 size={48} className="text-emerald-400 mx-auto" />
            <h2 className="font-display font-bold text-lg text-foreground">
              Withdrawal Request Submitted!
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Withdrawal request submitted successfully.{" "}
              <span className="text-foreground font-semibold">
                Admin will process within 24-48 hours.
              </span>
            </p>
            <Button
              type="button"
              onClick={handleNewRequest}
              data-ocid="withdraw.new_request_button"
              className="w-full h-11 rounded-xl bg-primary text-primary-foreground font-semibold mt-2"
            >
              New Withdrawal Request
            </Button>
          </div>
        )}

        {/* Form */}
        {!submitted && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Amount */}
            <div>
              <Label
                htmlFor="amount"
                className="text-foreground text-sm mb-2 block"
              >
                Withdrawal Amount (₹)
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setError("");
                }}
                className="bg-background border-border text-lg h-12"
                data-ocid="withdraw.amount_input"
              />
              {/* Quick select */}
              <div className="flex gap-2 mt-2">
                {QUICK_AMOUNTS.map((a) => (
                  <button
                    type="button"
                    key={a}
                    onClick={() => {
                      setAmount(String(a));
                      setError("");
                    }}
                    data-ocid={`withdraw.quick_${a}_button`}
                    className={cn(
                      "flex-1 py-2 rounded-xl border text-sm font-semibold transition-smooth",
                      amount === String(a)
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/40",
                    )}
                  >
                    ₹{a}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment method tabs */}
            <div>
              <Label className="text-foreground text-sm mb-2 block">
                Payment Method
              </Label>
              <div className="flex gap-2">
                {METHOD_TABS.map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => {
                      setMethod(m.id);
                      setError("");
                    }}
                    data-ocid={`withdraw.method_${m.id}_tab`}
                    className={cn(
                      "flex-1 py-2.5 rounded-xl border text-xs font-semibold transition-smooth flex items-center justify-center gap-1.5",
                      method === m.id
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/40",
                    )}
                  >
                    {m.icon}
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* UPI */}
            {method === "upi" && (
              <div>
                <Label
                  htmlFor="upi"
                  className="text-foreground text-sm mb-2 block"
                >
                  UPI ID
                </Label>
                <Input
                  id="upi"
                  placeholder="yourname@paytm / @gpay / @upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="bg-background border-border"
                  data-ocid="withdraw.upi_input"
                />
              </div>
            )}

            {/* QR */}
            {method === "qr" && (
              <div className="space-y-3">
                <div className="bg-card rounded-2xl p-5 border border-border text-center">
                  <div className="w-28 h-28 mx-auto rounded-xl bg-muted flex items-center justify-center">
                    <QrCode size={56} className="text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground text-xs mt-2">
                    Upload your UPI QR code or enter UPI ID below
                  </p>
                </div>
                <Input
                  placeholder="Your UPI ID (after scanning)"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="bg-background border-border"
                  data-ocid="withdraw.qr_upi_input"
                />
              </div>
            )}

            {/* Bank */}
            {method === "bank" && (
              <div className="space-y-3">
                <Input
                  placeholder="Account Holder Name"
                  value={holderName}
                  onChange={(e) => setHolderName(e.target.value)}
                  className="bg-background border-border"
                  data-ocid="withdraw.holder_input"
                />
                <Input
                  placeholder="Account Number"
                  value={accountNo}
                  onChange={(e) => setAccountNo(e.target.value)}
                  className="bg-background border-border"
                  data-ocid="withdraw.account_input"
                />
                <Input
                  placeholder="IFSC Code"
                  value={ifscCode}
                  onChange={(e) => setIfscCode(e.target.value)}
                  className="bg-background border-border uppercase"
                  data-ocid="withdraw.ifsc_input"
                />
              </div>
            )}

            {/* Error */}
            {error && (
              <div
                data-ocid="withdraw.error_state"
                className="flex items-center gap-2 bg-destructive/10 border border-destructive/20 rounded-xl px-3 py-2.5"
              >
                <XCircle size={14} className="text-destructive shrink-0" />
                <p className="text-destructive text-sm">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              data-ocid="withdraw.submit_button"
              disabled={!isValid}
              className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold shadow-elevated disabled:opacity-50"
            >
              Request Withdrawal
            </Button>
          </form>
        )}

        {/* Withdrawal History */}
        <div className="space-y-3">
          <h3 className="font-display font-semibold text-base text-foreground">
            Withdrawal History
          </h3>

          {withdrawals.length === 0 ? (
            <div
              data-ocid="withdraw.empty_state"
              className="bg-card rounded-2xl p-6 border border-border text-center space-y-2"
            >
              <ArrowDownLeft
                size={32}
                className="text-muted-foreground mx-auto"
              />
              <p className="text-foreground font-medium text-sm">
                No withdrawals yet
              </p>
              <p className="text-muted-foreground text-xs">
                Your withdrawal requests will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {withdrawals.map((tx, i) => (
                <div
                  key={tx.id}
                  data-ocid={`withdraw.item.${i + 1}`}
                  className="bg-card rounded-2xl p-4 border border-border flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground text-sm font-medium truncate">
                      {tx.description}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {new Date(tx.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="text-right shrink-0 space-y-1">
                    <p className="text-foreground font-bold text-sm">
                      ₹{tx.amount.toLocaleString("en-IN")}
                    </p>
                    {statusBadge(tx.status)}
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
