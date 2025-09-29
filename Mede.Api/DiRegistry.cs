using Mede.Api.Configuration;
using Mede.Library.Configuration;

namespace Mede.Api;

public static class DiRegistry
{
	public static IServiceCollection AddDiRegistry(this IServiceCollection services)
	{
		services.AddTransient<IConfigurationRepository, ConfigurationRepository>();
		services.AddTransient<IConfigurationService, ConfigurationService>();

		return services;
	}
}
