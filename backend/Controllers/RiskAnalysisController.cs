using AILeaseRiskPredictor.Api.DTOs;
using AILeaseRiskPredictor.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace AILeaseRiskPredictor.Api.Controllers;

[ApiController]
[Route("api/risk-analysis")]
public class RiskAnalysisController : ControllerBase
{
    private readonly ICustomerService _service;

    public RiskAnalysisController(ICustomerService service)
    {
        _service = service;
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<RiskAnalysisDto>> Get(int id, CancellationToken ct)
    {
        var result = await _service.GetRiskAnalysisAsync(id, ct);
        return result is null ? NotFound() : Ok(result);
    }
}
