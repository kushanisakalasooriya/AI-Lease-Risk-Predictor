using AILeaseRiskPredictor.Api.DTOs;
using AILeaseRiskPredictor.Api.Models;

namespace AILeaseRiskPredictor.Api.Services;

/// <summary>
/// Rule-based risk engine. Returns a 0–100 score, a Low/Medium/High level, and
/// the individual factors that contributed so the UI can render explainable charts.
/// </summary>
public class RiskCalculationService : IRiskCalculationService
{
    public RiskResult Calculate(Customer c)
    {
        var factors = new List<RiskFactorDto>();
        decimal score = 0;

        // Missed payments
        if (c.MissedPayments > 3)
        {
            score += 30;
            factors.Add(new RiskFactorDto("Missed Payments", 30,
                $"{c.MissedPayments} missed payments (> 3)."));
        }
        if (c.MissedPayments > 6)
        {
            score += 10;
            factors.Add(new RiskFactorDto("Severe Missed Payments", 10,
                $"{c.MissedPayments} missed payments (> 6)."));
        }

        // Average delay days
        if (c.AverageDelayDays > 10)
        {
            score += 20;
            factors.Add(new RiskFactorDto("Payment Delays", 20,
                $"Average delay of {c.AverageDelayDays} days (> 10)."));
        }
        if (c.AverageDelayDays > 20)
        {
            score += 10;
            factors.Add(new RiskFactorDto("Severe Delays", 10,
                $"Average delay of {c.AverageDelayDays} days (> 20)."));
        }

        // CRIB score
        if (c.CribScore < 500)
        {
            score += 40;
            factors.Add(new RiskFactorDto("Low CRIB Score", 40,
                $"CRIB score is {c.CribScore} (< 500)."));
        }
        if (c.CribScore < 400)
        {
            score += 10;
            factors.Add(new RiskFactorDto("Very Low CRIB Score", 10,
                $"CRIB score is {c.CribScore} (< 400)."));
        }

        // Installment-to-salary
        if (c.Salary > 0)
        {
            var installmentRatio = c.MonthlyInstallment / c.Salary;
            if (installmentRatio > 0.5m)
            {
                score += 15;
                factors.Add(new RiskFactorDto("High Installment Burden", 15,
                    $"Installment is {installmentRatio:P0} of salary."));
            }

            var liabilityRatio = c.ExistingLiabilities / c.Salary;
            if (liabilityRatio > 1m)
            {
                score += 10;
                factors.Add(new RiskFactorDto("High Existing Liabilities", 10,
                    $"Existing liabilities are {liabilityRatio:P0} of salary."));
            }
        }

        if (score > 100) score = 100;
        if (score < 0) score = 0;

        var level = RiskLevel.FromPercentage(score);

        if (factors.Count == 0)
        {
            factors.Add(new RiskFactorDto("Healthy Profile", 0,
                "No significant risk factors detected."));
        }

        return new RiskResult(Math.Round(score, 2), level, factors);
    }
}
