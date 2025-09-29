using Lamar;

namespace Mede.Library;

public class MedeObjectFactory
{
	private static readonly Lazy<IContainer> _containerBuilder = new(
		() => _injectedContainer ?? new Container(new ServiceRegistry()) { DisposalLock = DisposalLock.Ignore },
		LazyThreadSafetyMode.ExecutionAndPublication);

	private static IContainer? _injectedContainer;

	private static IContainer RootContainer => _containerBuilder.Value;

	public static IContainer Configure(Action<ServiceRegistry> configuration)
	{
		var services = ServiceRegistry.For(configuration);
		RootContainer.Configure(services);
		return (IContainer)GetNestedContainer();
	}

	public static void InjectContainer(IContainer container)
	{
		_injectedContainer = container;
	}

	private static IServiceContext GetNestedContainer()
	{
		return RootContainer.GetNestedContainer();
	}
}
