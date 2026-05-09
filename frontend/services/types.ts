export type RiskLevel = "Low" | "Medium" | "High";

export interface CreateCustomerPayload {
  name: string;
  nic: string;
  occupation: string;
  salary: number;
  leaseAmount: number;
  monthlyInstallment: number;
  missedPayments: number;
  averageDelayDays: number;
  existingLiabilities: number;
  cribScore: number;
}

export interface CustomerSummary {
  id: number;
  name: string;
  occupation: string;
  riskLevel: RiskLevel;
  riskPercentage: number;
  createdAt: string;
}

export interface CustomerDetail {
  id: number;
  name: string;
  nic: string;
  occupation: string;
  salary: number;
  leaseAmount: number;
  monthlyInstallment: number;
  missedPayments: number;
  averageDelayDays: number;
  existingLiabilities: number;
  cribScore: number;
  riskLevel: RiskLevel;
  riskPercentage: number;
  aiExplanation: string;
  createdAt: string;
}

export interface RiskFactor {
  factor: string;
  impact: number;
  description: string;
}

export interface RiskAnalysis {
  customerId: number;
  customerName: string;
  occupation: string;
  salary: number;
  leaseAmount: number;
  monthlyInstallment: number;
  cribScore: number;
  missedPayments: number;
  averageDelayDays: number;
  riskPercentage: number;
  riskLevel: RiskLevel;
  aiExplanation: string;
  riskFactors: RiskFactor[];
  createdAt: string;
}

export interface RiskDistributionItem {
  level: RiskLevel;
  count: number;
}

export interface DelayBucketItem {
  bucket: string;
  count: number;
}

export interface Dashboard {
  totalCustomers: number;
  highRisk: number;
  mediumRisk: number;
  lowRisk: number;
  averageRiskPercentage: number;
  riskDistribution: RiskDistributionItem[];
  paymentDelays: DelayBucketItem[];
  recentCustomers: CustomerSummary[];
}
