using System;
using TenderManagement.Domain.ValueObjects;

namespace TenderManagement.Domain.Entities
{
    public class Bidder
    {
        public int Id { get; set; }
        public string CompanyName { get; set; } = string.Empty;
        public string ContactPerson { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public Address Address { get; set; } = new Address();
        public DateTime RegisteredAt { get; set; }
        public bool IsApproved { get; set; } = false;

        // Navigation properties
        public ICollection<Bid> Bids { get; set; } = new List<Bid>();
    }
}