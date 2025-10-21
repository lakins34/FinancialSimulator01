import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Heart, Sparkles, TrendingUp } from "lucide-react";

interface WellbeingMetersProps {
  happiness: number;
  skillLevel: number;
  incomeBonus: number;
}

export default function WellbeingMeters({
  happiness,
  skillLevel,
  incomeBonus,
}: WellbeingMetersProps) {
  const getHappinessColor = () => {
    if (happiness >= 70) return "text-chart-1";
    if (happiness >= 40) return "text-chart-3";
    return "text-destructive";
  };

  const getHappinessStatus = () => {
    if (happiness >= 70) return "Great";
    if (happiness >= 40) return "Okay";
    return "Low";
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Heart className={`w-4 h-4 ${getHappinessColor()}`} />
              <span className="text-sm font-medium">Wellbeing</span>
            </div>
            <span className={`text-sm font-semibold ${getHappinessColor()}`}>
              {getHappinessStatus()}
            </span>
          </div>
          <Progress value={happiness} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1">
            {happiness < 30 && "Low wellbeing reduces opportunities!"}
            {happiness >= 30 && happiness < 70 && "Balance is key to success"}
            {happiness >= 70 && "High wellbeing unlocks opportunities!"}
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-chart-4" />
              <span className="text-sm font-medium">Skill Level</span>
            </div>
            <span className="text-sm font-semibold text-chart-4">
              {skillLevel}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Build skills to increase your earning potential
          </p>
        </div>

        {incomeBonus > 0 && (
          <div className="pt-2 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-chart-1" />
                <span className="text-sm font-medium">Income Bonus</span>
              </div>
              <span className="text-sm font-semibold font-mono text-chart-1">
                +${incomeBonus}/week
              </span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
