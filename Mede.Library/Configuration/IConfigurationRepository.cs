namespace Mede.Library.Configuration;

public interface IConfigurationRepository
{
	ConfigurationModel GetUserConfig();

	void UpdateLastLogin();
}
