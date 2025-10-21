import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Trophy,
  Target,
  TrendingUp,
  Heart,
  Sparkles,
  RefreshCw,
} from "lucide-react";

interface GameSummaryProps {
  goalReached: boolean;
  goalName: string;
  finalBalance: number;
  goalAmount: number;
  totalEarned: number;
  totalSpent: number;
  goodDecisions: number;
  poorDecisions: number;
  weeksPlayed: number;
  lessons: string[];
  onPlayAgain?: () => void;
}

export default function GameSummary({
  goalReached,
  goalName,
  finalBalance,
  goalAmount,
  totalEarned,
  totalSpent,
  goodDecisions,
  poorDecisions,
  weeksPlayed,
  lessons,
  onPlayAgain,
}: GameSummaryProps) {
  const savingsRate = totalEarned > 0 ? ((finalBalance / totalEarned) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      <Card className="p-8 text-center">
        {goalReached ? (
          <>
            <div className="inline-flex p-4 rounded-full bg-chart-1/10 mb-4">
              <Trophy className="w-12 h-12 text-chart-1" />
            </div>
            <h2 className="font-pixel text-sm leading-relaxed mb-2">
              Congratulations!
            </h2>
            <p className="text-muted-foreground mb-4">
              You reached your goal: {goalName}
            </p>
          </>
        ) : (
          <>
            <div className="inline-flex p-4 rounded-full bg-chart-3/10 mb-4">
              <Target className="w-12 h-12 text-chart-3" />
            </div>
            <h2 className="font-pixel text-sm leading-relaxed mb-2">
              Good Try!
            </h2>
            <p className="text-muted-foreground mb-4">
              You didn't quite reach {goalName}, but you learned a lot!
            </p>
          </>
        )}
        <div className="flex items-center justify-center gap-2">
          <Badge variant="outline" className="text-lg font-mono px-4 py-2">
            ${finalBalance.toLocaleString()} / ${goalAmount.toLocaleString()}
          </Badge>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-pixel text-xs leading-relaxed mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Your Journey
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 rounded-md bg-muted/50">
            <TrendingUp className="w-5 h-5 mx-auto mb-2 text-chart-1" />
            <p className="text-2xl font-mono font-bold">${totalEarned.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">Total Earned</p>
          </div>
          <div className="text-center p-4 rounded-md bg-muted/50">
            <Target className="w-5 h-5 mx-auto mb-2 text-chart-3" />
            <p className="text-2xl font-mono font-bold">${totalSpent.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">Total Spent</p>
          </div>
          <div className="text-center p-4 rounded-md bg-muted/50">
            <Heart className="w-5 h-5 mx-auto mb-2 text-chart-4" />
            <p className="text-2xl font-mono font-bold">{goodDecisions}</p>
            <p className="text-xs text-muted-foreground mt-1">Smart Choices</p>
          </div>
          <div className="text-center p-4 rounded-md bg-muted/50">
            <Sparkles className="w-5 h-5 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-mono font-bold">{savingsRate}%</p>
            <p className="text-xs text-muted-foreground mt-1">Savings Rate</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-pixel text-xs leading-relaxed mb-4">
          Lessons Learned
        </h3>
        <ul className="space-y-3">
          {lessons.map((lesson, index) => (
            <li key={index} className="flex gap-3">
              <Badge variant="secondary" className="shrink-0 w-6 h-6 flex items-center justify-center p-0">
                {index + 1}
              </Badge>
              <p className="text-sm">{lesson}</p>
            </li>
          ))}
        </ul>
      </Card>

      <Button onClick={onPlayAgain} className="w-full" size="lg" data-testid="button-play-again">
        <RefreshCw className="w-4 h-4 mr-2" />
        Play Again
      </Button>
    </div>
  );
}
