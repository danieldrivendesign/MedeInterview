using Microsoft.AspNetCore.Mvc;

namespace Mede.Api.Configuration;

[Route("config")]
public class ConfigurationController : ControllerBase
{
	private readonly IConfigurationService _configurationService;

	public ConfigurationController(IConfigurationService configurationService)
	{
		_configurationService = configurationService;
	}

	[HttpGet("")]
	public ActionResult<object> GetConfiguration()
	{
		var config = _configurationService.GetConfiguration();
		if (!config.HasAccess)
		{
			return Forbid();
		}

		_configurationService.UpdateLastLogin();

		return Ok(config);
	}

	// Example of Post request
	[HttpPost("something")]
	public ActionResult<bool> Something([FromBody] object data)
	{
		return Ok(data);
	}
}
