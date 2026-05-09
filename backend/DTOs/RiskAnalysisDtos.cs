namespace AILeaseRiskPredictor.Api.DTOs;

public record RiskFactorDto(string Factor, decimal Impact, string Description);

public record RiskAnalysisDto(
    int CustomerId,
    string CustomerName,
    string Occupation,
    decimal Salary,
    decimal LeaseAmount,
    decimal MonthlyInstallment,
    int CribScore,
    int MissedPayments,
    int AverageDelayDays,
    decimal RiskPercentage,
    string RiskLevel,
    string AIExplanation,
    IReadOnlyList<RiskFactorDto> RiskFactors,
    DateTime CreatedAt);
