import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target } from "lucide-react";

interface GoalCardProps {
  id: string;
  title: string;
  description: string;
  targetAmount: number;
  imageUrl: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export default function GoalCard({
  title,
  description,
  targetAmount,
  imageUrl,
  isSelected = false,
  onClick,
}: GoalCardProps) {
  return (
    <Card
      className={`overflow-hidden cursor-pointer hover-elevate active-elevate-2 transition-all ${
        isSelected ? "ring-2 ring-primary" : ""
      }`}
      onClick={onClick}
      data-testid={`card-goal-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-pixel text-xs leading-relaxed" data-testid={`text-goal-title-${title.toLowerCase().replace(/\s+/g, "-")}`}>
            {title}
          </h3>
          <Badge variant="secondary" className="shrink-0">
            <Target className="w-3 h-3 mr-1" />
            ${targetAmount.toLocaleString()}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </Card>
  );
}
