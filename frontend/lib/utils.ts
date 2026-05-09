import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, currency = "LKR") {
  return new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function riskColor(level: string) {
  switch (level.toLowerCase()) {
    case "high":
      return "text-risk-high";
    case "medium":
      return "text-risk-medium";
    default:
      return "text-risk-low";
  }
}

export function riskBg(level: string) {
  switch (level.toLowerCase()) {
    case "high":
      return "bg-risk-high/10 text-risk-high border-risk-high/30";
    case "medium":
      return "bg-risk-medium/10 text-risk-medium border-risk-medium/30";
    default:
      return "bg-risk-low/10 text-risk-low border-risk-low/30";
  }
}
