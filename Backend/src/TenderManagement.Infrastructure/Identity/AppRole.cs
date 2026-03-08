using Microsoft.AspNetCore.Identity;

namespace TenderManagement.Infrastructure.Identity
{
    public class AppRole : IdentityRole
    {
        public string Description { get; set; } = string.Empty;
    }
}