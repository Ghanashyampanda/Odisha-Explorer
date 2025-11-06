import { Badge } from "@/lib/types";
import { Card, CardContent } from "./ui/card";
import { cn } from "@/lib/utils";
import { Lock, Mountain, Utensils, Zap, Waves, Tent } from "lucide-react";

const badgeIcons: Record<string, React.ElementType> = {
  "temple-seeker": Zap,
  "waterfall-wanderer": Waves,
  "safari-ranger": Tent,
  "cave-explorer": Mountain,
  "food-fan": Utensils,
};

export function BadgeCard({ badge, unlocked }: { badge: Badge; unlocked: boolean }) {
  const Icon = badgeIcons[badge.id] || Lock;

  return (
    <Card className={cn("text-center p-4 transition-all", !unlocked && "bg-muted/50")}>
      <CardContent className="p-2 flex flex-col items-center justify-center gap-2">
        <div
          className={cn(
            "h-16 w-16 rounded-full flex items-center justify-center bg-primary/10",
            !unlocked && "bg-muted-foreground/10"
          )}
        >
          <Icon
            className={cn(
              "h-8 w-8 text-primary",
              !unlocked && "text-muted-foreground/50"
            )}
          />
        </div>
        <h3
          className={cn(
            "font-semibold font-headline text-sm",
            !unlocked && "text-muted-foreground"
          )}
        >
          {badge.name}
        </h3>
        {unlocked ? (
           <p className="text-xs text-muted-foreground">Unlocked!</p>
        ): (
             <p className="text-xs text-muted-foreground">{badge.description}</p>
        )}
      </CardContent>
    </Card>
  );
}
