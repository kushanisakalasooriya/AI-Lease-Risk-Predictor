import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Charts } from "@/components/charts/Charts";
import { DashboardCards } from "@/components/dashboard/DashboardCards";
import { RecentCustomersTable } from "@/components/dashboard/RecentCustomersTable";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { api } from "@/services/api";
import type { Dashboard } from "@/services/types";

export const dynamic = "force-dynamic";

async function loadDashboard(): Promise<Dashboard | null> {
  try {
    return await api.getDashboard();
  } catch {
    return null;
  }
}

export default async function DashboardPage() {
  const data = await loadDashboard();

  if (!data) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Card>
          <CardHeader>
            <CardTitle>Cannot reach the API</CardTitle>
            <CardDescription>
              Make sure the backend is running on{" "}
              <code className="rounded bg-muted px-1.5 py-0.5">
                {process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5080"}
              </code>{" "}
              and try again.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Portfolio risk overview at a glance.
          </p>
        </div>
        <Button asChild>
          <Link href="/customers/new">
            New customer <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <DashboardCards
        total={data.totalCustomers}
        high={data.highRisk}
        medium={data.mediumRisk}
        low={data.lowRisk}
      />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Average portfolio risk</CardTitle>
            <CardDescription>
              Mean of the rule-based score across all customers.
            </CardDescription>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary">
            <TrendingUp className="h-5 w-5" />
          </span>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">
            {Number(data.averageRiskPercentage).toFixed(1)}%
          </div>
        </CardContent>
      </Card>

      <Charts
        distribution={data.riskDistribution}
        delays={data.paymentDelays}
      />

      <RecentCustomersTable customers={data.recentCustomers} />
    </div>
  );
}
