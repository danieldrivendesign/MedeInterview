using Lamar;
using Lamar.Microsoft.DependencyInjection;
using Mede.Library;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json.Converters;

namespace Mede.Api;

public static class Program
{
	private const string BASE_PATH = "/api";

	public static async Task<int> Main(string[] args)
	{
		var builder = CreateHostBuilder(args);
		var app = builder.Build();
		app.UsePathBase(BASE_PATH);
		app.MapControllers();

		var container = app.Services.GetRequiredService<IContainer>();
		MedeObjectFactory.InjectContainer(container);

		await app.RunAsync();
		return 0;
	}

	private static WebApplicationBuilder CreateHostBuilder(string[] args)
	{
		var builder = WebApplication.CreateBuilder(args);
		builder.Host.UseLamar(x =>
		{
			x.IncludeRegistry<DiRegistry>();
			x.AddControllers().AddNewtonsoftJson(SetupJsonOptions);
		});

		builder.Services.AddHttpContextAccessor();

		return builder;
	}

	private static void SetupJsonOptions(MvcNewtonsoftJsonOptions options)
	{
		options.SerializerSettings.Converters.Add(new StringEnumConverter());
	}
}
