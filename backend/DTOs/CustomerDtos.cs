using System.ComponentModel.DataAnnotations;

namespace AILeaseRiskPredictor.Api.DTOs;

public record CreateCustomerDto
{
    [Required, MaxLength(120)]
    public string Name { get; init; } = string.Empty;

    [MaxLength(20)]
    public string Nic { get; init; } = string.Empty;

    [MaxLength(80)]
    public string Occupation { get; init; } = string.Empty;

    [Range(0, double.MaxValue)]
    public decimal Salary { get; init; }

    [Range(0, double.MaxValue)]
    public decimal LeaseAmount { get; init; }

    [Range(0, double.MaxValue)]
    public decimal MonthlyInstallment { get; init; }

    [Range(0, int.MaxValue)]
    public int MissedPayments { get; init; }

    [Range(0, int.MaxValue)]
    public int AverageDelayDays { get; init; }

    [Range(0, double.MaxValue)]
    public decimal ExistingLiabilities { get; init; }

    [Range(0, 1000)]
    public int CribScore { get; init; }
}

public record CustomerSummaryDto(
    int Id,
    string Name,
    string Occupation,
    string RiskLevel,
    decimal RiskPercentage,
    DateTime CreatedAt);

public record CustomerDetailDto(
    int Id,
    string Name,
    string Nic,
    string Occupation,
    decimal Salary,
    decimal LeaseAmount,
    decimal MonthlyInstallment,
    int MissedPayments,
    int AverageDelayDays,
    decimal ExistingLiabilities,
    int CribScore,
    string RiskLevel,
    decimal RiskPercentage,
    string AIExplanation,
    DateTime CreatedAt);
