using Mede.Library.Configuration;

namespace Mede.Api.Configuration;

public class ConfigurationService : IConfigurationService
{
	private readonly IConfigurationRepository _repository;

	public ConfigurationService(IConfigurationRepository repository)
	{
		_repository = repository;
	}

	public ConfigurationModel GetConfiguration()
	{
		return _repository.GetUserConfig();
	}

	public void UpdateLastLogin()
	{
		_repository.UpdateLastLogin();
	}
}
