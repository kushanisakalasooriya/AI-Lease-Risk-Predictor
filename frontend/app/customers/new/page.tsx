import { CustomerForm } from "@/components/forms/CustomerForm";

export default function NewCustomerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">New customer</h1>
        <p className="text-muted-foreground">
          Enter the customer&apos;s details — we&apos;ll calculate the risk
          score and ask AI to explain the result.
        </p>
      </div>

      <CustomerForm />
    </div>
  );
}
