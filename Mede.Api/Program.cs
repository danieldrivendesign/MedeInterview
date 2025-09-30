using Mede.Library.User;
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

		await app.RunAsync();
		return 0;
	}

	private static WebApplicationBuilder CreateHostBuilder(string[] args)
	{
		var builder = WebApplication.CreateBuilder(args);

		builder.Services.AddControllers().AddNewtonsoftJson(SetupJsonOptions);
		builder.Services.AddDiRegistry();
		builder.Services.AddScoped<IUserRepository, UserRepository>();
		builder.Services.AddHttpContextAccessor();

		return builder;
	}

	private static void SetupJsonOptions(MvcNewtonsoftJsonOptions options)
	{
		options.SerializerSettings.Converters.Add(new StringEnumConverter());
	}
}