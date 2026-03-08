using TenderManagement.Domain.ValueObjects;

namespace TenderManagement.Domain.Entities
{
    public class ProjectContact
    {
        public int Id { get; set; }
        public int ProjectId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public Address Address { get; set; } = new Address();
        public string Role { get; set; } = string.Empty;

        // Navigation
        public Project Project { get; set; } = null!;
    }
}