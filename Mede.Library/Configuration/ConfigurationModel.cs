namespace Mede.Library.Configuration;

public class ConfigurationModel
{
	public int UserId { get; set; }

	public required string UserName { get; set; }

	public bool HasAccess { get; set; }

	public DateTime LastLoginDate { get; set; }
}
