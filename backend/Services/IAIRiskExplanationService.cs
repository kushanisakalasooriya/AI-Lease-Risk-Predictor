using AILeaseRiskPredictor.Api.DTOs;
using AILeaseRiskPredictor.Api.Models;

namespace AILeaseRiskPredictor.Api.Services;

public interface IAIRiskExplanationService
{
    Task<string> ExplainAsync(
        Customer customer,
        RiskResult risk,
        CancellationToken ct = default);
}
