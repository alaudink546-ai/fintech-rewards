import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { useNavigate } from "@tanstack/react-router";
import { ArrowDown, Download, Gift, TrendingUp } from "lucide-react";

const TYPE_CONFIG = {
  daily_reward: {
    label: "Daily Reward",
    color: "text-primary",
    icon: TrendingUp,
    bg: "bg-primary/10",
  },
  referral_bonus: {
    label: "Referral Bonus",
    color: "text-accent",
    icon: Gift,
    bg: "bg-accent/10",
  },
  withdrawal: {
    label: "Withdrawal",
    color: "text-destructive",
    icon: ArrowDown,
    bg: "bg-destructive/10",
  },
} as const;

export default function WalletPage() {
  const walletBalance = useAppStore((s) => s.walletBalance);
  const allTransactions = useAppStore((s) => s.transactions);
  const transactions = allTransactions.filter((tx) => tx.status === "approved");
  const navigate = useNavigate();

  return (
    <Layout title="Wallet">
      <div className="px-4 pt-4 pb-4 space-y-4">
        {/* Balance hero */}
        <div
          data-ocid="wallet.balance_card"
          className="bg-card rounded-2xl p-5 border border-border shadow-elevated relative overflow-hidden"
        >
          <div className="absolute inset-0 gradient-card opacity-50" />
          <div className="relative">
            <p className="text-muted-foreground text-xs uppercase tracking-wider">
              Total Balance
            </p>
            <p className="font-display font-bold text-4xl text-foreground mt-1">
              ₹
              {walletBalance.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
            <p className="text-muted-foreground text-xs mt-2">
              Used for referral bonuses and plan rewards only.
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            onClick={() => navigate({ to: "/withdraw" })}
            data-ocid="wallet.withdraw_button"
            className="h-12 rounded-xl bg-primary text-primary-foreground font-bold shadow-elevated flex items-center gap-2"
          >
            <Download size={16} /> Withdraw
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate({ to: "/plans" })}
            data-ocid="wallet.invest_button"
            className="h-12 rounded-xl border-border font-bold flex items-center gap-2"
          >
            <TrendingUp size={16} /> Invest
          </Button>
        </div>

        {/* Transactions */}
        <div>
          <h3 className="font-display font-bold text-lg text-foreground mb-3">
            Transaction History
          </h3>
          {transactions.length === 0 ? (
            <div
              data-ocid="wallet.empty_state"
              className="bg-card rounded-2xl p-8 border border-border text-center"
            >
              <p className="text-4xl mb-3">💳</p>
              <p className="text-foreground font-semibold">
                No transactions yet
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Purchase a plan or earn referral bonuses to see your transaction
                history here.
              </p>
            </div>
          ) : (
            <div data-ocid="wallet.transactions_list" className="space-y-2">
              {transactions.map((tx, idx) => {
                const config = TYPE_CONFIG[tx.type];
                const Icon = config.icon;
                return (
                  <div
                    key={tx.id}
                    data-ocid={`wallet.transaction.item.${idx + 1}`}
                    className="bg-card rounded-xl p-3 border border-border flex items-center gap-3"
                  >
                    <div
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                        config.bg,
                      )}
                    >
                      <Icon size={18} className={config.color} />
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
                    <div className="text-right flex-shrink-0">
                      <p
                        className={cn(
                          "font-bold text-sm",
                          tx.type === "withdrawal"
                            ? "text-destructive"
                            : "text-primary",
                        )}
                      >
                        {tx.type !== "withdrawal" ? "+" : "-"}₹
                        {Math.abs(tx.amount).toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                      <Badge
                        className={cn(
                          "text-[10px] px-1.5 py-0 capitalize",
                          tx.status === "approved"
                            ? "bg-green-500/15 text-green-400 border-0"
                            : tx.status === "pending"
                              ? "bg-yellow-500/15 text-yellow-400 border-0"
                              : "bg-destructive/15 text-destructive border-0",
                        )}
                      >
                        {tx.status}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
