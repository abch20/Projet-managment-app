using TenderManagement.Domain.ValueObjects;

namespace TenderManagement.Domain.Entities
{
    public class ProjectLot
    {
        public int Id { get; set; }
        public int ProjectId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public Money Budget { get; set; } = new Money();

        // Navigation
        public Project Project { get; set; } = null!;
    }
}