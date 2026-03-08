using TenderManagement.Domain.ValueObjects;

namespace TenderManagement.Domain.Entities
{
    public class TenderLot
    {
        public int Id { get; set; }
        public int TenderId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public Money Budget { get; set; } = new Money();

        // Navigation
        public Tender Tender { get; set; } = null!;
    }
}