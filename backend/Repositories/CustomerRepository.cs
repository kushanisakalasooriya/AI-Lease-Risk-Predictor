using AILeaseRiskPredictor.Api.Database;
using AILeaseRiskPredictor.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace AILeaseRiskPredictor.Api.Repositories;

public class CustomerRepository : ICustomerRepository
{
    private readonly AppDbContext _db;

    public CustomerRepository(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Customer> AddAsync(Customer customer, CancellationToken ct = default)
    {
        _db.Customers.Add(customer);
        await _db.SaveChangesAsync(ct);
        return customer;
    }

    public async Task<Customer> UpdateAsync(Customer customer, CancellationToken ct = default)
    {
        _db.Customers.Update(customer);
        await _db.SaveChangesAsync(ct);
        return customer;
    }

    public Task<Customer?> GetByIdAsync(int id, CancellationToken ct = default) =>
        _db.Customers.AsNoTracking().FirstOrDefaultAsync(c => c.Id == id, ct);

    public Task<Customer?> GetTrackedByIdAsync(int id, CancellationToken ct = default) =>
        _db.Customers.FirstOrDefaultAsync(c => c.Id == id, ct);

    public async Task<IReadOnlyList<Customer>> GetAllAsync(CancellationToken ct = default) =>
        await _db.Customers.AsNoTracking()
            .OrderByDescending(c => c.CreatedAt)
            .ToListAsync(ct);

    public async Task<IReadOnlyList<Customer>> GetRecentAsync(int take, CancellationToken ct = default) =>
        await _db.Customers.AsNoTracking()
            .OrderByDescending(c => c.CreatedAt)
            .Take(take)
            .ToListAsync(ct);

    public Task<int> CountByLevelAsync(string level, CancellationToken ct = default) =>
        _db.Customers.CountAsync(c => c.RiskLevel == level, ct);

    public Task<int> CountAsync(CancellationToken ct = default) =>
        _db.Customers.CountAsync(ct);

    public async Task<decimal> AverageRiskPercentageAsync(CancellationToken ct = default)
    {
        if (!await _db.Customers.AnyAsync(ct)) return 0m;
        return await _db.Customers.AverageAsync(c => c.RiskPercentage, ct);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct = default)
    {
        var customer = await _db.Customers.FindAsync(new object[] { id }, ct);
        if (customer is null) return false;
        _db.Customers.Remove(customer);
        await _db.SaveChangesAsync(ct);
        return true;
    }
}
