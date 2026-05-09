using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using AILeaseRiskPredictor.Api.Models;

namespace AILeaseRiskPredictor.Api.Services;

/// <summary>
/// Generates a professional natural-language explanation for the customer's risk
/// using the OpenAI Chat Completions API. Falls back to a deterministic local
/// summary when no API key is configured or the call fails — so the app keeps
/// working in all environments.
/// </summary>
public class AIRiskExplanationService : IAIRiskExplanationService
{
    private readonly HttpClient _http;
    private readonly IConfiguration _config;
    private readonly ILogger<AIRiskExplanationService> _logger;

    public AIRiskExplanationService(
        HttpClient http,
        IConfiguration config,
        ILogger<AIRiskExplanationService> logger)
    {
        _http = http;
        _config = config;
        _logger = logger;
    }

    public async Task<string> ExplainAsync(
        Customer customer,
        RiskResult risk,
        CancellationToken ct = default)
    {
        var apiKey = _config["OpenAI:ApiKey"];
        var model = _config["OpenAI:Model"] ?? "gpt-4o-mini";
        var baseUrl = _config["OpenAI:BaseUrl"] ?? "https://api.openai.com/v1";

        if (string.IsNullOrWhiteSpace(apiKey))
        {
            _logger.LogInformation("OpenAI key not configured — using local fallback explanation.");
            return BuildLocalExplanation(customer, risk);
        }

        try
        {
            var prompt = BuildPrompt(customer, risk);

            var request = new HttpRequestMessage(HttpMethod.Post, $"{baseUrl.TrimEnd('/')}/chat/completions")
            {
                Content = JsonContent.Create(new
                {
                    model,
                    temperature = 0.4,
                    max_tokens = 280,
                    messages = new object[]
                    {
                        new { role = "system", content =
                            "You are a senior credit-risk analyst for a vehicle leasing company. " +
                            "Write concise, professional, and objective explanations (2-4 sentences) " +
                            "for customer risk scores. Avoid bullet lists; produce flowing prose." },
                        new { role = "user", content = prompt }
                    }
                })
            };
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", apiKey);

            using var response = await _http.SendAsync(request, ct);
            if (!response.IsSuccessStatusCode)
            {
                var body = await response.Content.ReadAsStringAsync(ct);
                _logger.LogWarning("OpenAI returned {Status}: {Body}", response.StatusCode, body);
                return BuildLocalExplanation(customer, risk);
            }

            using var stream = await response.Content.ReadAsStreamAsync(ct);
            using var doc = await JsonDocument.ParseAsync(stream, cancellationToken: ct);
            var content = doc.RootElement
                .GetProperty("choices")[0]
                .GetProperty("message")
                .GetProperty("content")
                .GetString();

            return string.IsNullOrWhiteSpace(content)
                ? BuildLocalExplanation(customer, risk)
                : content!.Trim();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to call OpenAI; using local fallback.");
            return BuildLocalExplanation(customer, risk);
        }
    }

    private static string BuildPrompt(Customer c, RiskResult risk)
    {
        var factors = string.Join(", ", risk.Factors.Select(f => f.Factor));
        return $"""
        Analyse this leasing customer and explain why they are classified as {risk.Level} risk
        ({risk.Percentage}%).

        Customer:
        - Name: {c.Name}
        - Occupation: {c.Occupation}
        - Salary: {c.Salary:N0}
        - Lease amount: {c.LeaseAmount:N0}
        - Monthly installment: {c.MonthlyInstallment:N0}
        - Existing liabilities: {c.ExistingLiabilities:N0}
        - Missed payments: {c.MissedPayments}
        - Average delay days: {c.AverageDelayDays}
        - CRIB score: {c.CribScore}

        Triggered risk factors: {factors}

        Write 2-4 professional sentences explaining the rating and what should be monitored.
        """;
    }

    private static string BuildLocalExplanation(Customer c, RiskResult risk)
    {
        var triggers = risk.Factors
            .Where(f => f.Impact > 0)
            .Select(f => f.Description)
            .ToList();

        var triggerText = triggers.Count == 0
            ? "no significant negative indicators were detected"
            : string.Join(" ", triggers);

        var ratio = c.Salary > 0
            ? $" The monthly installment represents {(c.MonthlyInstallment / c.Salary):P0} of the customer's monthly salary."
            : string.Empty;

        return $"Based on the available data, {c.Name} is classified as {risk.Level} risk " +
               $"with a score of {risk.Percentage}%. {triggerText}.{ratio} " +
               "Continued monitoring of payment behaviour and CRIB updates is recommended.";
    }
}
