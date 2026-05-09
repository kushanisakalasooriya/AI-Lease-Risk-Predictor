namespace AILeaseRiskPredictor.Api.DTOs;

public record RiskDistributionItem(string Level, int Count);

public record DelayBucketItem(string Bucket, int Count);

public record DashboardDto(
    int TotalCustomers,
    int HighRisk,
    int MediumRisk,
    int LowRisk,
    decimal AverageRiskPercentage,
    IReadOnlyList<RiskDistributionItem> RiskDistribution,
    IReadOnlyList<DelayBucketItem> PaymentDelays,
    IReadOnlyList<CustomerSummaryDto> RecentCustomers);
