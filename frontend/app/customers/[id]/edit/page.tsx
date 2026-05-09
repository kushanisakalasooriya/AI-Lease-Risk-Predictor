import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CustomerForm } from "@/components/forms/CustomerForm";
import { Button } from "@/components/ui/button";
import { api } from "@/services/api";
import type { CustomerDetail } from "@/services/types";

export const dynamic = "force-dynamic";

async function load(id: number): Promise<CustomerDetail | null> {
  try {
    return await api.getCustomer(id);
  } catch {
    return null;
  }
}

export default async function EditCustomerPage({
  params,
}: {
  params: { id: string };
}) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) notFound();

  const customer = await load(id);
  if (!customer) notFound();

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm">
        <Link href={`/risk-analysis/${id}`}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to risk analysis
        </Link>
      </Button>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit customer</h1>
        <p className="text-muted-foreground">
          Update {customer.name}&apos;s details — the risk score and AI
          explanation will be re-calculated automatically.
        </p>
      </div>

      <CustomerForm
        mode="edit"
        customerId={id}
        initialValues={customer}
      />
    </div>
  );
}
