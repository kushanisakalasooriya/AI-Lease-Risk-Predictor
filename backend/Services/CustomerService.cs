using AILeaseRiskPredictor.Api.DTOs;
using AILeaseRiskPredictor.Api.Models;
using AILeaseRiskPredictor.Api.Repositories;

namespace AILeaseRiskPredictor.Api.Services;

public class CustomerService : ICustomerService
{
    private readonly ICustomerRepository _repo;
    private readonly IRiskCalculationService _risk;
    private readonly IAIRiskExplanationService _ai;

    public CustomerService(
        ICustomerRepository repo,
        IRiskCalculationService risk,
        IAIRiskExplanationService ai)
    {
        _repo = repo;
        _risk = risk;
        _ai = ai;
    }

    public async Task<CustomerDetailDto> CreateAsync(CreateCustomerDto dto, CancellationToken ct = default)
    {
        var customer = new Customer
        {
            Name = dto.Name.Trim(),
            Nic = dto.Nic.Trim(),
            Occupation = dto.Occupation.Trim(),
            Salary = dto.Salary,
            LeaseAmount = dto.LeaseAmount,
            MonthlyInstallment = dto.MonthlyInstallment,
            MissedPayments = dto.MissedPayments,
            AverageDelayDays = dto.AverageDelayDays,
            ExistingLiabilities = dto.ExistingLiabilities,
            CribScore = dto.CribScore,
            CreatedAt = DateTime.UtcNow
        };

        var risk = _risk.Calculate(customer);
        customer.RiskPercentage = risk.Percentage;
        customer.RiskLevel = risk.Level;
        customer.AIExplanation = await _ai.ExplainAsync(customer, risk, ct);

        var saved = await _repo.AddAsync(customer, ct);
        return ToDetail(saved);
    }

    public async Task<CustomerDetailDto?> UpdateAsync(int id, CreateCustomerDto dto, CancellationToken ct = default)
    {
        var customer = await _repo.GetTrackedByIdAsync(id, ct);
        if (customer is null) return null;

        customer.Name = dto.Name.Trim();
        customer.Nic = dto.Nic.Trim();
        customer.Occupation = dto.Occupation.Trim();
        customer.Salary = dto.Salary;
        customer.LeaseAmount = dto.LeaseAmount;
        customer.MonthlyInstallment = dto.MonthlyInstallment;
        customer.MissedPayments = dto.MissedPayments;
        customer.AverageDelayDays = dto.AverageDelayDays;
        customer.ExistingLiabilities = dto.ExistingLiabilities;
        customer.CribScore = dto.CribScore;

        var risk = _risk.Calculate(customer);
        customer.RiskPercentage = risk.Percentage;
        customer.RiskLevel = risk.Level;
        customer.AIExplanation = await _ai.ExplainAsync(customer, risk, ct);

        var saved = await _repo.UpdateAsync(customer, ct);
        return ToDetail(saved);
    }

    public async Task<CustomerDetailDto?> GetAsync(int id, CancellationToken ct = default)
    {
        var c = await _repo.GetByIdAsync(id, ct);
        return c is null ? null : ToDetail(c);
    }

    public async Task<IReadOnlyList<CustomerSummaryDto>> ListAsync(CancellationToken ct = default)
    {
        var list = await _repo.GetAllAsync(ct);
        return list.Select(ToSummary).ToList();
    }

    public Task<bool> DeleteAsync(int id, CancellationToken ct = default) =>
        _repo.DeleteAsync(id, ct);

    public async Task<RiskAnalysisDto?> GetRiskAnalysisAsync(int id, CancellationToken ct = default)
    {
        var c = await _repo.GetByIdAsync(id, ct);
        if (c is null) return null;

        var risk = _risk.Calculate(c);

        return new RiskAnalysisDto(
            CustomerId: c.Id,
            CustomerName: c.Name,
            Occupation: c.Occupation,
            Salary: c.Salary,
            LeaseAmount: c.LeaseAmount,
            MonthlyInstallment: c.MonthlyInstallment,
            CribScore: c.CribScore,
            MissedPayments: c.MissedPayments,
            AverageDelayDays: c.AverageDelayDays,
            RiskPercentage: c.RiskPercentage,
            RiskLevel: c.RiskLevel,
            AIExplanation: c.AIExplanation,
            RiskFactors: risk.Factors,
            CreatedAt: c.CreatedAt);
    }

    internal static CustomerDetailDto ToDetail(Customer c) => new(
        c.Id, c.Name, c.Nic, c.Occupation,
        c.Salary, c.LeaseAmount, c.MonthlyInstallment,
        c.MissedPayments, c.AverageDelayDays, c.ExistingLiabilities,
        c.CribScore, c.RiskLevel, c.RiskPercentage, c.AIExplanation, c.CreatedAt);

    internal static CustomerSummaryDto ToSummary(Customer c) => new(
        c.Id, c.Name, c.Occupation, c.RiskLevel, c.RiskPercentage, c.CreatedAt);
}
