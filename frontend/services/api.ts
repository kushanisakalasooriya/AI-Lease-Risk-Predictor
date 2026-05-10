import type {
  CreateCustomerPayload,
  CustomerDetail,
  CustomerSummary,
  Dashboard,
  RiskAnalysis,
} from "./types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5080";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!res.ok) {
    let message = `Request failed: ${res.status} ${res.statusText}`;
    try {
      const body = await res.json();
      if (body?.title) message = body.title;
      if (body?.errors) {
        const flat = Object.values(body.errors).flat().join(" ");
        if (flat) message = flat;
      }
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  createCustomer: (payload: CreateCustomerPayload) =>
    request<CustomerDetail>("/api/customers", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  updateCustomer: (id: number, payload: CreateCustomerPayload) =>
    request<CustomerDetail>(`/api/customers/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),

  listCustomers: () => request<CustomerSummary[]>("/api/customers"),

  getCustomer: (id: number) =>
    request<CustomerDetail>(`/api/customers/${id}`),

  deleteCustomer: (id: number) =>
    request<void>(`/api/customers/${id}`, { method: "DELETE" }),

  getRiskAnalysis: (id: number) =>
    request<RiskAnalysis>(`/api/risk-analysis/${id}`),

  getDashboard: () => request<Dashboard>("/api/dashboard"),
};
