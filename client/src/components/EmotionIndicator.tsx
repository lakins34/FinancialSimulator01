import { Card } from "@/components/ui/card";
import { Smile, Meh, Frown, Sparkles } from "lucide-react";

interface EmotionIndicatorProps {
  emotion: "happy" | "stressed" | "excited" | "neutral";
  message: string;
}

const emotionConfig = {
  happy: {
    icon: Smile,
    color: "text-chart-1",
    bg: "bg-chart-1/10",
    label: "Feeling Good",
  },
  stressed: {
    icon: Frown,
    color: "text-chart-3",
    bg: "bg-chart-3/10",
    label: "Stressed",
  },
  excited: {
    icon: Sparkles,
    color: "text-chart-4",
    bg: "bg-chart-4/10",
    label: "Excited",
  },
  neutral: {
    icon: Meh,
    color: "text-muted-foreground",
    bg: "bg-muted",
    label: "Neutral",
  },
};

export default function EmotionIndicator({
  emotion,
  message,
}: EmotionIndicatorProps) {
  const config = emotionConfig[emotion];
  const Icon = config.icon;

  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-md ${config.bg}`}>
          <Icon className={`w-6 h-6 ${config.color}`} />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-muted-foreground">
            {config.label}
          </p>
          <p className="text-sm font-medium" data-testid="text-emotion-message">
            {message}
          </p>
        </div>
      </div>
    </Card>
  );
}
