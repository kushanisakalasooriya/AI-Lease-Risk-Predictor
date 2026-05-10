using AILeaseRiskPredictor.Api.Models;

namespace AILeaseRiskPredictor.Api.Repositories;

public interface ICustomerRepository
{
    Task<Customer> AddAsync(Customer customer, CancellationToken ct = default);
    Task<Customer> UpdateAsync(Customer customer, CancellationToken ct = default);
    Task<Customer?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<Customer?> GetTrackedByIdAsync(int id, CancellationToken ct = default);
    Task<IReadOnlyList<Customer>> GetAllAsync(CancellationToken ct = default);
    Task<IReadOnlyList<Customer>> GetRecentAsync(int take, CancellationToken ct = default);
    Task<int> CountByLevelAsync(string level, CancellationToken ct = default);
    Task<int> CountAsync(CancellationToken ct = default);
    Task<decimal> AverageRiskPercentageAsync(CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
}
