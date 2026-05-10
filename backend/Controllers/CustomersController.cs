using AILeaseRiskPredictor.Api.DTOs;
using AILeaseRiskPredictor.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace AILeaseRiskPredictor.Api.Controllers;

[ApiController]
[Route("api/customers")]
public class CustomersController : ControllerBase
{
    private readonly ICustomerService _service;

    public CustomersController(ICustomerService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<ActionResult<CustomerDetailDto>> Create(
        [FromBody] CreateCustomerDto dto,
        CancellationToken ct)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        var created = await _service.CreateAsync(dto, ct);
        return CreatedAtAction(nameof(Get), new { id = created.Id }, created);
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<CustomerSummaryDto>>> List(CancellationToken ct)
    {
        var list = await _service.ListAsync(ct);
        return Ok(list);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<CustomerDetailDto>> Get(int id, CancellationToken ct)
    {
        var customer = await _service.GetAsync(id, ct);
        return customer is null ? NotFound() : Ok(customer);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<CustomerDetailDto>> Update(
        int id,
        [FromBody] CreateCustomerDto dto,
        CancellationToken ct)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        var updated = await _service.UpdateAsync(id, dto, ct);
        return updated is null ? NotFound() : Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        var deleted = await _service.DeleteAsync(id, ct);
        return deleted ? NoContent() : NotFound();
    }
}
