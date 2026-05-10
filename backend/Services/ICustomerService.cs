using AILeaseRiskPredictor.Api.DTOs;

namespace AILeaseRiskPredictor.Api.Services;

public interface ICustomerService
{
    Task<CustomerDetailDto> CreateAsync(CreateCustomerDto dto, CancellationToken ct = default);
    Task<CustomerDetailDto?> UpdateAsync(int id, CreateCustomerDto dto, CancellationToken ct = default);
    Task<CustomerDetailDto?> GetAsync(int id, CancellationToken ct = default);
    Task<IReadOnlyList<CustomerSummaryDto>> ListAsync(CancellationToken ct = default);
    Task<RiskAnalysisDto?> GetRiskAnalysisAsync(int id, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
}
