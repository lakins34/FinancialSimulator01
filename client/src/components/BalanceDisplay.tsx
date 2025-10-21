import { Card } from "@/components/ui/card";
import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface BalanceDisplayProps {
  balance: number;
  change?: number;
  label?: string;
}

export default function BalanceDisplay({
  balance,
  change,
  label = "Current Balance",
}: BalanceDisplayProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm text-muted-foreground">{label}</p>
        <DollarSign className="w-5 h-5 text-chart-1" />
      </div>
      <div className="flex items-baseline gap-2">
        <h2
          className="text-4xl font-mono font-bold text-foreground"
          data-testid="text-balance-amount"
        >
          ${balance.toLocaleString()}
        </h2>
        {change !== undefined && (
          <Badge
            variant={isPositive ? "default" : "destructive"}
            className="gap-1"
          >
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            ${Math.abs(change).toLocaleString()}
          </Badge>
        )}
      </div>
    </Card>
  );
}
