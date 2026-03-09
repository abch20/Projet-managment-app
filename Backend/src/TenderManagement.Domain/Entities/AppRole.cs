using Microsoft.AspNetCore.Identity;

namespace TenderManagement.Domain.Entities; 

public class AppRole : IdentityRole
{
    public string? Description { get; set; }

    public static class Names
    {
        public const string Admin   = "Admin";
        public const string Manager = "Manager";
        public const string Analyst = "Analyst";
        public const string Bidder  = "Bidder";

        public static readonly string[] All = [Admin, Manager, Analyst, Bidder];
    }
}