using AILeaseRiskPredictor.Api.DTOs;
using AILeaseRiskPredictor.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace AILeaseRiskPredictor.Api.Controllers;

[ApiController]
[Route("api/dashboard")]
public class DashboardController : ControllerBase
{
    private readonly IDashboardService _service;

    public DashboardController(IDashboardService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<ActionResult<DashboardDto>> Get(CancellationToken ct)
    {
        var result = await _service.GetAsync(ct);
        return Ok(result);
    }
}
