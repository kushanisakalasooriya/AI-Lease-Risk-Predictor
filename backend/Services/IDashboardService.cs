using AILeaseRiskPredictor.Api.DTOs;

namespace AILeaseRiskPredictor.Api.Services;

public interface IDashboardService
{
    Task<DashboardDto> GetAsync(CancellationToken ct = default);
}
