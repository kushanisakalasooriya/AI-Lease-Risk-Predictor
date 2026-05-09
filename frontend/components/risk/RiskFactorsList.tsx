import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { RiskFactor } from "@/services/types";

export function RiskFactorsList({ factors }: { factors: RiskFactor[] }) {
  const triggered = factors.filter((f) => f.impact > 0);
  const max = Math.max(...triggered.map((f) => f.impact), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Triggered risk factors</CardTitle>
        <CardDescription>
          Each contributor that pushed the score upward.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {triggered.length === 0 ? (
          <p className="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
            No negative factors triggered. Healthy profile.
          </p>
        ) : (
          <ul className="space-y-3">
            {triggered.map((f) => (
              <li
                key={f.factor}
                className="rounded-md border bg-card/50 p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{f.factor}</span>
                  <span className="text-xs font-semibold text-risk-high">
                    +{f.impact}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {f.description}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-risk-high"
                    style={{ width: `${(f.impact / max) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
