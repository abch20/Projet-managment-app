using System;
using TenderManagement.Domain.Enums;
using TenderManagement.Domain.ValueObjects;

namespace TenderManagement.Domain.Entities
{
    public class Bid
    {
        public int Id { get; set; }
        public int TenderId { get; set; }
        public int BidderId { get; set; }
        public Money Amount { get; set; } = new Money();
        public string Proposal { get; set; } = string.Empty;
        public BidStatus Status { get; set; } = BidStatus.Submitted;
        public DateTime SubmittedAt { get; set; }
        public DateTime? EvaluatedAt { get; set; }

        // Navigation properties
        public Tender Tender { get; set; } = null!;
        public Bidder Bidder { get; set; } = null!;
    }
}