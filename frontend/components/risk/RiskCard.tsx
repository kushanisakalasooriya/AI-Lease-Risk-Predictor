import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/services/types";

const variantFor = (level: RiskLevel) =>
  level === "High" ? "high" : level === "Medium" ? "medium" : "low";

const ringFor = (level: RiskLevel) =>
  level === "High"
    ? "ring-risk-high/40"
    : level === "Medium"
      ? "ring-risk-medium/40"
      : "ring-risk-low/40";

export function RiskCard({
  level,
  percentage,
}: {
  level: RiskLevel;
  percentage: number;
}) {
  const pct = Math.round(percentage);
  const offset = 100 - pct;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Risk Score</CardTitle>
        <CardDescription>
          Combined score from the rule-based engine.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-6">
          <div
            className={cn(
              "relative grid h-32 w-32 place-items-center rounded-full bg-muted/40 ring-8",
              ringFor(level)
            )}
          >
            <svg
              className="absolute inset-0 -rotate-90"
              viewBox="0 0 36 36"
              aria-hidden
            >
              <circle
                cx="18"
                cy="18"
                r="16"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="3.5"
              />
              <circle
                cx="18"
                cy="18"
                r="16"
                fill="none"
                stroke={
                  level === "High"
                    ? "hsl(0 80% 60%)"
                    : level === "Medium"
                      ? "hsl(40 95% 55%)"
                      : "hsl(150 70% 45%)"
                }
                strokeWidth="3.5"
                strokeDasharray="100 100"
                strokeDashoffset={offset}
                strokeLinecap="round"
              />
            </svg>
            <div className="text-center">
              <div className="text-3xl font-bold">{pct}%</div>
              <div className="text-xs text-muted-foreground">risk</div>
            </div>
          </div>

          <div className="space-y-2">
            <Badge variant={variantFor(level)} className="text-sm">
              {level} risk
            </Badge>
            <p className="max-w-sm text-sm text-muted-foreground">
              {level === "High" &&
                "Strong indicators of potential default. Immediate review recommended."}
              {level === "Medium" &&
                "Mixed signals. Monitor payment behaviour closely."}
              {level === "Low" &&
                "Profile looks healthy. Standard monitoring is sufficient."}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
