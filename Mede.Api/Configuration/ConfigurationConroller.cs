using Microsoft.AspNetCore.Mvc;

namespace Mede.Api.Configuration;

[Route("config")]
public class ConfigurationController : ControllerBase
{
	[HttpGet("")]
	public ActionResult<object> GetConfiguration()
	{
		return Ok(new
		{
			UserName = "Test User"
		});
	}

	// Example of Post request
	[HttpPost("something")]
	public ActionResult<bool> Something([FromBody] object data)
	{
		return Ok(data);
	}
}
