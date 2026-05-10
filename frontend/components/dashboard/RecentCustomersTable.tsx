import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { RecentCustomerDeleteButton } from "@/components/dashboard/RecentCustomerDeleteButton";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { CustomerSummary } from "@/services/types";

const variantFor = (level: string) =>
  level === "High" ? "high" : level === "Medium" ? "medium" : "low";

export function RecentCustomersTable({
  customers,
}: {
  customers: CustomerSummary[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent customers</CardTitle>
        <CardDescription>
          The 10 most recently analysed leasing applicants.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {customers.length === 0 ? (
          <div className="rounded-md border border-dashed p-10 text-center text-sm text-muted-foreground">
            No customers yet.{" "}
            <Link
              className="font-medium text-primary hover:underline"
              href="/customers/new"
            >
              Add your first one
            </Link>
            .
          </div>
        ) : (
          <div className="overflow-hidden rounded-md border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-2 text-left font-medium">Name</th>
                  <th className="px-4 py-2 text-left font-medium">Occupation</th>
                  <th className="px-4 py-2 text-left font-medium">Risk</th>
                  <th className="px-4 py-2 text-left font-medium">Score</th>
                  <th className="px-4 py-2 text-left font-medium">Created</th>
                  <th className="px-4 py-2 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {customers.map((c) => (
                  <tr key={c.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium">{c.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {c.occupation || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={variantFor(c.riskLevel)}>
                        {c.riskLevel}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      {Number(c.riskPercentage).toFixed(0)}%
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {formatDate(c.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <Link
                          href={`/risk-analysis/${c.id}`}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-primary hover:bg-primary/10"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </Link>
                        <Link
                          href={`/customers/${c.id}/edit`}
                          className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium text-foreground/80 hover:bg-accent hover:text-accent-foreground"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </Link>
                        <RecentCustomerDeleteButton
                          customerId={c.id}
                          customerName={c.name}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
