namespace Mede.Library.User;

public class UserRepository : IUserRepository
{
	private static readonly List<UserModel> _users =
	[
		new()
		{
			UserId = 1,
			FirstName = "Admin",
			LastName = "Admin",
			Email = "admin@gmail.com",
			DepartmentId = 1,
			IsTestUser = true
		},
		new()
		{
			UserId = 2,
			FirstName = "John",
			LastName = "Doe",
			Email = "John@gmail.com",
			DepartmentId = 3,
			IsTestUser = false
		},
		new()
		{
			UserId = 3,
			FirstName = "Jane",
			LastName = "Smith",
			Email = "jane@gmail.com",
			DepartmentId = 2,
			IsTestUser = false
		},
	];

	public UserModel GetUser(int userId)
	{
		return _users.First(u => u.UserId == userId);
	}

	public void UpdateUser(UserModel user)
	{
		var existingUser = _users.First(u => u.UserId == user.UserId);
		existingUser.FirstName = user.FirstName;
		existingUser.LastName = user.LastName;
		existingUser.Email = user.Email;
		existingUser.DepartmentId = user.DepartmentId;
		existingUser.IsTestUser = user.IsTestUser;
	}

	public DepartmentModel[] GetDepartments()
	{
		return new[]
		{
			new DepartmentModel { Id = 1, Name = "Engineering" },
			new DepartmentModel { Id = 2, Name = "Human Resources" },
			new DepartmentModel { Id = 3, Name = "Marketing" },
			new DepartmentModel { Id = 4, Name = "Sales" },
			new DepartmentModel { Id = 5, Name = "Finance" }
		};
	}
}
