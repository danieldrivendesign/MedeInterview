namespace Mede.Library.User;

public class UserModel
{
	public int UserId { get; set; }

	public required string FirstName { get; set; }

	public required string LastName { get; set; }

	public required string Email { get; set; }

	public required short DepartmentId { get; set; }

	public required bool IsTestUser { get; set; }
}
