import Link from "next/link";
import { ArrowRight, BarChart3, Brain, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="grid gap-10 py-10 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            Smarter leasing decisions
          </span>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Predict default risk{" "}
            <span className="bg-gradient-to-r from-primary to-fuchsia-500 bg-clip-text text-transparent">
              before it happens
            </span>
          </h1>
          <p className="text-lg text-muted-foreground">
            A rule-based risk engine combined with OpenAI-generated
            explanations gives your team a clear view of every leasing
            customer&apos;s default probability.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/dashboard">
                Go to dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/customers/new">Analyse a customer</Link>
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-lg">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Sample analysis
              </span>
              <span className="rounded-full bg-risk-high/10 px-3 py-1 text-xs font-semibold text-risk-high">
                High risk · 90%
              </span>
            </div>
            <div className="rounded-lg bg-muted/40 p-4 text-sm leading-relaxed">
              Customer demonstrates repeated delayed payment behaviour, a
              monthly installment that consumes more than 70% of salary, and a
              CRIB score below 500. Continued monitoring of payment patterns is
              strongly recommended.
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="rounded-md bg-muted/40 p-3">
                <div className="text-base font-semibold">5</div>
                <div className="text-muted-foreground">Missed</div>
              </div>
              <div className="rounded-md bg-muted/40 p-3">
                <div className="text-base font-semibold">15d</div>
                <div className="text-muted-foreground">Avg delay</div>
              </div>
              <div className="rounded-md bg-muted/40 p-3">
                <div className="text-base font-semibold">450</div>
                <div className="text-muted-foreground">CRIB</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Feature
          icon={<ShieldCheck className="h-5 w-5" />}
          title="Rule-based engine"
          description="Deterministic, auditable scoring using the factors that matter most: missed payments, delays, CRIB, and affordability."
        />
        <Feature
          icon={<Brain className="h-5 w-5" />}
          title="AI explanations"
          description="OpenAI converts the score into a clear, professional summary your credit team can share with stakeholders."
        />
        <Feature
          icon={<BarChart3 className="h-5 w-5" />}
          title="Beautiful dashboards"
          description="Track portfolio risk distribution and payment behaviour with interactive charts and live counters."
        />
      </section>
    </div>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card>
      <CardHeader className="space-y-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </span>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent />
    </Card>
  );
}
