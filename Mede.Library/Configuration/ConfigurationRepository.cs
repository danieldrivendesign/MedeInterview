namespace Mede.Library.Configuration;

public class ConfigurationRepository : IConfigurationRepository
{
	private static DateTime _lastLogin = DateTime.UtcNow.AddDays(-1);

	public ConfigurationModel GetUserConfig()
	{
		return new ConfigurationModel
		{
			UserId = 2,
			UserName = "John Doe",
			HasAccess = true,
			LastLoginDate = _lastLogin
		};
	}

	public void UpdateLastLogin()
	{
		_lastLogin = DateTime.UtcNow;
	}
}
