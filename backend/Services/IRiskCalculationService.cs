using AILeaseRiskPredictor.Api.DTOs;
using AILeaseRiskPredictor.Api.Models;

namespace AILeaseRiskPredictor.Api.Services;

public record RiskResult(decimal Percentage, string Level, IReadOnlyList<RiskFactorDto> Factors);

public interface IRiskCalculationService
{
    RiskResult Calculate(Customer customer);
}
