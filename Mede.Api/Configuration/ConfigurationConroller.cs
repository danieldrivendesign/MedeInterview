using Microsoft.AspNetCore.Mvc;

namespace Mede.Api.Configuration;

[Route("config")]
public class ConfigurationController : ControllerBase
{
	[HttpGet("")]
	public object GetConfiguration()
	{
		return new { Message = "Configuration endpoint is working." };
	}
}
