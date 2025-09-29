namespace Mede.Library.User;

public interface IUserRepository
{
	UserModel GetUser(int userId);
	void UpdateUser(UserModel user);
	DepartmentModel[] GetDepartments();
}
