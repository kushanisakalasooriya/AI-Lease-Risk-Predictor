using System.ComponentModel.DataAnnotations;

namespace AILeaseRiskPredictor.Api.Models;

public class Customer
{
    public int Id { get; set; }

    [MaxLength(120)]
    public string Name { get; set; } = string.Empty;

    [MaxLength(20)]
    public string Nic { get; set; } = string.Empty;

    [MaxLength(80)]
    public string Occupation { get; set; } = string.Empty;

    public decimal Salary { get; set; }
    public decimal LeaseAmount { get; set; }
    public decimal MonthlyInstallment { get; set; }

    public int MissedPayments { get; set; }
    public int AverageDelayDays { get; set; }
    public decimal ExistingLiabilities { get; set; }
    public int CribScore { get; set; }

    [MaxLength(20)]
    public string RiskLevel { get; set; } = "Low";
    public decimal RiskPercentage { get; set; }

    public string AIExplanation { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
