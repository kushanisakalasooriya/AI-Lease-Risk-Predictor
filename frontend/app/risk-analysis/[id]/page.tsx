import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";
import { AIExplanation } from "@/components/ai/AIExplanation";
import { RiskCard } from "@/components/risk/RiskCard";
import { RiskFactorsList } from "@/components/risk/RiskFactorsList";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import { api } from "@/services/api";
import type { RiskAnalysis } from "@/services/types";

export const dynamic = "force-dynamic";

async function load(id: number): Promise<RiskAnalysis | null> {
  try {
    return await api.getRiskAnalysis(id);
  } catch {
    return null;
  }
}

export default async function RiskAnalysisPage({
  params,
}: {
  params: { id: string };
}) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) notFound();

  const data = await load(id);
  if (!data) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button asChild variant="ghost" size="sm">
          <Link href="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to dashboard
          </Link>
        </Button>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">
            Created {formatDate(data.createdAt)}
          </span>
          <Button asChild size="sm" variant="outline">
            <Link href={`/customers/${data.customerId}/edit`}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </Link>
          </Button>
        </div>
      </div>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {data.customerName}
        </h1>
        <p className="text-muted-foreground">{data.occupation || "Customer"}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <RiskCard level={data.riskLevel} percentage={data.riskPercentage} />

        <Card>
          <CardHeader>
            <CardTitle>Customer summary</CardTitle>
            <CardDescription>Key fields used to compute risk.</CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <Stat label="Salary" value={formatCurrency(data.salary)} />
              <Stat label="Lease amount" value={formatCurrency(data.leaseAmount)} />
              <Stat
                label="Monthly installment"
                value={formatCurrency(data.monthlyInstallment)}
              />
              <Stat label="CRIB score" value={data.cribScore.toString()} />
              <Stat
                label="Missed payments"
                value={data.missedPayments.toString()}
              />
              <Stat
                label="Avg delay"
                value={`${data.averageDelayDays} days`}
              />
            </dl>
          </CardContent>
        </Card>
      </div>

      <AIExplanation text={data.aiExplanation} />

      <RiskFactorsList factors={data.riskFactors} />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-muted/40 p-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}
