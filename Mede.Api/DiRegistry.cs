using Lamar;

namespace Mede.Api;

public class DiRegistry : ServiceRegistry
{
	public DiRegistry()
	{
		this.AddHttpClient();
		RegisterCommonDependencies();
	}

	private void RegisterCommonDependencies()
	{

	}
}
