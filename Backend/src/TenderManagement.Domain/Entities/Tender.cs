using System;
using TenderManagement.Domain.Enums;
using TenderManagement.Domain.ValueObjects;

namespace TenderManagement.Domain.Entities
{
    public class Tender
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public TenderStatusCode Status { get; set; } = TenderStatusCode.Draft;
        public DateTime OpeningDate { get; set; }
        public DateTime ClosingDate { get; set; }
        public Money Budget { get; set; } = new Money();
        public string Requirements { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }

        // Navigation properties
        public ICollection<Bid> Bids { get; set; } = new List<Bid>();
        public Project? Project { get; set; }
        public Workflow? Workflow { get; set; }
    }
}