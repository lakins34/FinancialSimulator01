import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Coffee,
  Gift,
  Briefcase,
  ShoppingBag,
  Heart,
  Zap,
} from "lucide-react";

interface DecisionCardProps {
  title: string;
  description: string;
  cost?: number;
  benefit?: number;
  emotionLevel?: "low" | "medium" | "high";
  type: "temptation" | "opportunity" | "expense" | "earning";
  onAccept?: () => void;
  onDecline?: () => void;
}

const iconMap = {
  temptation: Coffee,
  opportunity: Briefcase,
  expense: Gift,
  earning: Zap,
};

const emotionColors = {
  low: "bg-chart-1",
  medium: "bg-chart-3",
  high: "bg-destructive",
};

export default function DecisionCard({
  title,
  description,
  cost,
  benefit,
  emotionLevel = "low",
  type,
  onAccept,
  onDecline,
}: DecisionCardProps) {
  const Icon = iconMap[type];

  return (
    <Card className="overflow-hidden">
      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`p-3 rounded-md ${
              type === "temptation"
                ? "bg-chart-3/10"
                : type === "opportunity"
                  ? "bg-chart-1/10"
                  : type === "expense"
                    ? "bg-destructive/10"
                    : "bg-chart-2/10"
            }`}
          >
            <Icon
              className={`w-6 h-6 ${
                type === "temptation"
                  ? "text-chart-3"
                  : type === "opportunity"
                    ? "text-chart-1"
                    : type === "expense"
                      ? "text-destructive"
                      : "text-chart-2"
              }`}
            />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-lg" data-testid={`text-decision-title`}>
                {title}
              </h3>
              {type === "temptation" && (
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4 text-chart-3" />
                  <div className="flex gap-0.5">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`w-1.5 h-1.5 rounded-full ${
                          (emotionLevel === "high" && i <= 3) ||
                          (emotionLevel === "medium" && i <= 2) ||
                          (emotionLevel === "low" && i <= 1)
                            ? emotionColors[emotionLevel]
                            : "bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-4">{description}</p>
            <div className="flex items-center gap-2 mb-4">
              {cost !== undefined && (
                <Badge variant="destructive" className="font-mono">
                  -${cost.toLocaleString()}
                </Badge>
              )}
              {benefit !== undefined && (
                <Badge variant="default" className="font-mono">
                  +${benefit.toLocaleString()}
                </Badge>
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={onAccept}
            className="flex-1"
            data-testid="button-accept-decision"
          >
            {cost ? "Buy It" : "Accept"}
          </Button>
          <Button
            onClick={onDecline}
            variant="outline"
            className="flex-1"
            data-testid="button-decline-decision"
          >
            {cost ? "Pass" : "Decline"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
