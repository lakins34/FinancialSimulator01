import { Card } from "@/components/ui/card";
import { Calendar, TrendingUp, ShoppingBag, Sparkles } from "lucide-react";

interface GameStatsProps {
  week: number;
  totalWeeks: number;
  totalEarned: number;
  totalSpent: number;
  decisionsGood: number;
  decisionsRegret: number;
}

export default function GameStats({
  week,
  totalWeeks,
  totalEarned,
  totalSpent,
  decisionsGood,
  decisionsRegret,
}: GameStatsProps) {
  return (
    <Card className="p-6">
      <h3 className="font-pixel text-xs leading-relaxed mb-4">Game Stats</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span className="text-xs">Progress</span>
          </div>
          <p className="font-mono text-lg font-semibold" data-testid="text-week-progress">
            Week {week}/{totalWeeks}
          </p>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs">Earned</span>
          </div>
          <p className="font-mono text-lg font-semibold text-chart-1">
            ${totalEarned.toLocaleString()}
          </p>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <ShoppingBag className="w-4 h-4" />
            <span className="text-xs">Spent</span>
          </div>
          <p className="font-mono text-lg font-semibold text-chart-3">
            ${totalSpent.toLocaleString()}
          </p>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs">Decisions</span>
          </div>
          <p className="font-mono text-lg font-semibold">
            <span className="text-chart-1">{decisionsGood}</span>
            <span className="text-muted-foreground"> / </span>
            <span className="text-destructive">{decisionsRegret}</span>
          </p>
        </div>
      </div>
    </Card>
  );
}
