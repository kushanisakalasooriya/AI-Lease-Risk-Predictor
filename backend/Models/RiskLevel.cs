namespace AILeaseRiskPredictor.Api.Models;

public static class RiskLevel
{
    public const string Low = "Low";
    public const string Medium = "Medium";
    public const string High = "High";

    public static string FromPercentage(decimal percentage)
    {
        if (percentage >= 60) return High;
        if (percentage >= 30) return Medium;
        return Low;
    }
}
