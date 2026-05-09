import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle2, ShieldAlert, Users } from "lucide-react";

interface DashboardCardsProps {
  total: number;
  high: number;
  medium: number;
  low: number;
}

export function DashboardCards({
  total,
  high,
  medium,
  low,
}: DashboardCardsProps) {
  const cards = [
    {
      label: "Total Customers",
      value: total,
      icon: Users,
      tone: "text-primary bg-primary/10",
    },
    {
      label: "High Risk",
      value: high,
      icon: AlertTriangle,
      tone: "text-risk-high bg-risk-high/10",
    },
    {
      label: "Medium Risk",
      value: medium,
      icon: ShieldAlert,
      tone: "text-risk-medium bg-risk-medium/10",
    },
    {
      label: "Low Risk",
      value: low,
      icon: CheckCircle2,
      tone: "text-risk-low bg-risk-low/10",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => (
        <Card key={c.label}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {c.label}
            </CardTitle>
            <span
              className={cn(
                "grid h-9 w-9 place-items-center rounded-md",
                c.tone
              )}
            >
              <c.icon className="h-5 w-5" />
            </span>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold tracking-tight">{c.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
