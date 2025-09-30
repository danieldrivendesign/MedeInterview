using Mede.Library.User;
using Microsoft.AspNetCore.Mvc;

namespace Mede.Api;

[Route("user")]
public class UserController : ControllerBase
{
	private readonly IUserRepository _userRepository;

	public UserController(IUserRepository userRepository)
	{
		_userRepository = userRepository;
	}

	[HttpGet("departments")]
	public ActionResult<object> GetUserDepartments()
	{
		var departments = _userRepository.GetDepartments();
		return Ok(departments);
	}

	[HttpGet("{id:int}")]
	public ActionResult<object> GetUser(int id)
	{
		var user = _userRepository.GetUser(id);
		return Ok(user);
	}

	[HttpPost("")]
	public ActionResult<bool> UpdateUser([FromBody] UserModel user)
	{
		_userRepository.UpdateUser(user);
		return Ok(true);
	}
}