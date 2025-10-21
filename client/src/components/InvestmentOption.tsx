import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PiggyBank, TrendingUp, AlertTriangle } from "lucide-react";

interface InvestmentOptionProps {
  name: string;
  description: string;
  riskLevel: "low" | "medium" | "high";
  potentialReturn: string;
  minInvestment: number;
  onInvest?: () => void;
}

const riskConfig = {
  low: {
    color: "text-chart-1",
    bg: "bg-chart-1/10",
    icon: PiggyBank,
    label: "Low Risk",
  },
  medium: {
    color: "text-chart-3",
    bg: "bg-chart-3/10",
    icon: TrendingUp,
    label: "Medium Risk",
  },
  high: {
    color: "text-destructive",
    bg: "bg-destructive/10",
    icon: AlertTriangle,
    label: "High Risk",
  },
};

export default function InvestmentOption({
  name,
  description,
  riskLevel,
  potentialReturn,
  minInvestment,
  onInvest,
}: InvestmentOptionProps) {
  const config = riskConfig[riskLevel];
  const Icon = config.icon;

  return (
    <Card className="p-6 hover-elevate">
      <div className="flex items-start gap-4 mb-4">
        <div className={`p-3 rounded-md ${config.bg}`}>
          <Icon className={`w-6 h-6 ${config.color}`} />
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-lg">{name}</h3>
            <Badge variant="secondary">{config.label}</Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <p className="text-xs text-muted-foreground">Potential Return</p>
              <p className="font-mono font-semibold text-chart-1">
                {potentialReturn}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Minimum</p>
              <p className="font-mono font-semibold">
                ${minInvestment.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
      <Button onClick={onInvest} className="w-full" data-testid="button-invest">
        Invest Now
      </Button>
    </Card>
  );
}
