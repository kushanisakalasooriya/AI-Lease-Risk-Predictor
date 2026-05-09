using AILeaseRiskPredictor.Api.DTOs;
using AILeaseRiskPredictor.Api.Models;
using AILeaseRiskPredictor.Api.Repositories;

namespace AILeaseRiskPredictor.Api.Services;

public class DashboardService : IDashboardService
{
    private readonly ICustomerRepository _repo;

    public DashboardService(ICustomerRepository repo)
    {
        _repo = repo;
    }

    public async Task<DashboardDto> GetAsync(CancellationToken ct = default)
    {
        var total = await _repo.CountAsync(ct);
        var high = await _repo.CountByLevelAsync(RiskLevel.High, ct);
        var medium = await _repo.CountByLevelAsync(RiskLevel.Medium, ct);
        var low = await _repo.CountByLevelAsync(RiskLevel.Low, ct);
        var avg = await _repo.AverageRiskPercentageAsync(ct);
        var recent = await _repo.GetRecentAsync(10, ct);

        var distribution = new List<RiskDistributionItem>
        {
            new(RiskLevel.Low, low),
            new(RiskLevel.Medium, medium),
            new(RiskLevel.High, high)
        };

        var delays = BuildDelayBuckets(recent);

        return new DashboardDto(
            TotalCustomers: total,
            HighRisk: high,
            MediumRisk: medium,
            LowRisk: low,
            AverageRiskPercentage: Math.Round(avg, 2),
            RiskDistribution: distribution,
            PaymentDelays: delays,
            RecentCustomers: recent.Select(CustomerService.ToSummary).ToList());
    }

    private static IReadOnlyList<DelayBucketItem> BuildDelayBuckets(IEnumerable<Customer> customers)
    {
        var b0 = 0; var b1 = 0; var b2 = 0; var b3 = 0;
        foreach (var c in customers)
        {
            if (c.AverageDelayDays <= 0) b0++;
            else if (c.AverageDelayDays <= 5) b1++;
            else if (c.AverageDelayDays <= 15) b2++;
            else b3++;
        }
        return new List<DelayBucketItem>
        {
            new("On time", b0),
            new("1-5 days", b1),
            new("6-15 days", b2),
            new("16+ days", b3)
        };
    }
}
