using Mede.Library.Configuration;

namespace Mede.Api.Configuration;

public interface IConfigurationService
{
	ConfigurationModel GetConfiguration();
	void UpdateLastLogin();
}