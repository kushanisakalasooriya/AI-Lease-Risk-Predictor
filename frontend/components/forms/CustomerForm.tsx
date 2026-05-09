"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/services/api";
import type { CreateCustomerPayload, CustomerDetail } from "@/services/types";

const blank: CreateCustomerPayload = {
  name: "",
  nic: "",
  occupation: "",
  salary: 0,
  leaseAmount: 0,
  monthlyInstallment: 0,
  missedPayments: 0,
  averageDelayDays: 0,
  existingLiabilities: 0,
  cribScore: 600,
};

interface CustomerFormProps {
  mode?: "create" | "edit";
  customerId?: number;
  initialValues?: CustomerDetail;
}

export function CustomerForm({
  mode = "create",
  customerId,
  initialValues,
}: CustomerFormProps) {
  const router = useRouter();
  const initial = initialValues
    ? toPayload(initialValues)
    : blank;

  const [form, setForm] = useState<CreateCustomerPayload>(initial);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof CreateCustomerPayload>(
    key: K,
    value: CreateCustomerPayload[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function num(value: string): number {
    if (value === "") return 0;
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError("Name is required.");
      return;
    }
    if (form.salary <= 0) {
      setError("Salary must be greater than zero.");
      return;
    }
    if (form.cribScore < 0 || form.cribScore > 1000) {
      setError("CRIB score must be between 0 and 1000.");
      return;
    }

    try {
      setSubmitting(true);
      const result =
        mode === "edit" && customerId
          ? await api.updateCustomer(customerId, form)
          : await api.createCustomer(form);

      router.push(`/risk-analysis/${result.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  const submitLabel = mode === "edit" ? "Save changes" : "Analyse risk";
  const submittingLabel = mode === "edit" ? "Saving…" : "Analysing…";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <Section
        title="Customer Details"
        description="Personal and employment information."
      >
        <Field label="Full name" required>
          <Input
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="John Doe"
            required
          />
        </Field>
        <Field label="NIC">
          <Input
            value={form.nic}
            onChange={(e) => update("nic", e.target.value)}
            placeholder="199012345V"
          />
        </Field>
        <Field label="Occupation">
          <Input
            value={form.occupation}
            onChange={(e) => update("occupation", e.target.value)}
            placeholder="Software Engineer"
          />
        </Field>
        <Field label="Monthly salary (LKR)" required>
          <Input
            type="number"
            min={0}
            value={form.salary || ""}
            onChange={(e) => update("salary", num(e.target.value))}
            placeholder="120000"
            required
          />
        </Field>
      </Section>

      <Section
        title="Lease Details"
        description="The leasing facility being evaluated."
      >
        <Field label="Lease amount (LKR)">
          <Input
            type="number"
            min={0}
            value={form.leaseAmount || ""}
            onChange={(e) => update("leaseAmount", num(e.target.value))}
            placeholder="5000000"
          />
        </Field>
        <Field label="Monthly installment (LKR)">
          <Input
            type="number"
            min={0}
            value={form.monthlyInstallment || ""}
            onChange={(e) =>
              update("monthlyInstallment", num(e.target.value))
            }
            placeholder="85000"
          />
        </Field>
      </Section>

      <Section
        title="Payment Behaviour"
        description="Indicators that drive the risk score."
      >
        <Field label="Missed payments">
          <Input
            type="number"
            min={0}
            value={form.missedPayments || ""}
            onChange={(e) =>
              update("missedPayments", Math.max(0, Math.floor(num(e.target.value))))
            }
            placeholder="0"
          />
        </Field>
        <Field label="Average delay (days)">
          <Input
            type="number"
            min={0}
            value={form.averageDelayDays || ""}
            onChange={(e) =>
              update(
                "averageDelayDays",
                Math.max(0, Math.floor(num(e.target.value)))
              )
            }
            placeholder="0"
          />
        </Field>
        <Field label="Existing liabilities (LKR)">
          <Input
            type="number"
            min={0}
            value={form.existingLiabilities || ""}
            onChange={(e) =>
              update("existingLiabilities", num(e.target.value))
            }
            placeholder="0"
          />
        </Field>
        <Field label="CRIB score (0-1000)" required>
          <Input
            type="number"
            min={0}
            max={1000}
            value={form.cribScore}
            onChange={(e) => update("cribScore", Math.floor(num(e.target.value)))}
            required
          />
        </Field>
      </Section>

      {error && (
        <div className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            mode === "edit" ? router.back() : setForm(blank)
          }
          disabled={submitting}
        >
          {mode === "edit" ? "Cancel" : "Reset"}
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {submitting ? submittingLabel : submitLabel}
        </Button>
      </div>
    </form>
  );
}

function toPayload(c: CustomerDetail): CreateCustomerPayload {
  return {
    name: c.name,
    nic: c.nic,
    occupation: c.occupation,
    salary: Number(c.salary),
    leaseAmount: Number(c.leaseAmount),
    monthlyInstallment: Number(c.monthlyInstallment),
    missedPayments: c.missedPayments,
    averageDelayDays: c.averageDelayDays,
    existingLiabilities: Number(c.existingLiabilities),
    cribScore: c.cribScore,
  };
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2">{children}</CardContent>
    </Card>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </Label>
      {children}
    </div>
  );
}
