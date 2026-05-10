"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { api } from "@/services/api";

export function RecentCustomerDeleteButton({
  customerId,
  customerName,
}: {
  customerId: number;
  customerName: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onDelete() {
    const ok = window.confirm(
      `Delete customer "${customerName}"? This cannot be undone.`,
    );
    if (!ok) return;
    try {
      setBusy(true);
      await api.deleteCustomer(customerId);
      router.refresh();
    } catch {
      window.alert("Could not delete customer. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={onDelete}
      disabled={busy}
      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-destructive hover:bg-destructive/10 disabled:pointer-events-none disabled:opacity-50"
    >
      {busy ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
      ) : (
        <Trash2 className="h-3.5 w-3.5" aria-hidden />
      )}
      Delete
    </button>
  );
}
