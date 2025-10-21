import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Target } from "lucide-react";

interface ProgressBarProps {
  current: number;
  target: number;
  goalName: string;
}

export default function ProgressBar({
  current,
  target,
  goalName,
}: ProgressBarProps) {
  const percentage = Math.min((current / target) * 100, 100);
  const remaining = Math.max(target - current, 0);

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Target className="w-5 h-5 text-chart-4" />
        <h3 className="font-pixel text-xs leading-relaxed">
          Goal: {goalName}
        </h3>
      </div>
      <div className="space-y-3">
        <Progress value={percentage} className="h-3" />
        <div className="flex items-center justify-between text-sm">
          <div>
            <span className="font-mono font-semibold text-chart-1">
              ${current.toLocaleString()}
            </span>
            <span className="text-muted-foreground"> saved</span>
          </div>
          <div className="text-right">
            <span className="text-muted-foreground">$</span>
            <span className="font-mono font-semibold">
              {remaining.toLocaleString()}
            </span>
            <span className="text-muted-foreground"> to go</span>
          </div>
        </div>
        <div className="text-center">
          <span className="text-2xl font-mono font-bold text-chart-4">
            {percentage.toFixed(1)}%
          </span>
          <span className="text-sm text-muted-foreground ml-2">complete</span>
        </div>
      </div>
    </Card>
  );
}
