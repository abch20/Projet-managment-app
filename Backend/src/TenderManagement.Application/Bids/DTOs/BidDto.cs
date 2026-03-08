namespace TenderManagement.Application.Bids.DTOs
{
    public class BidDto
    {
        public int Id { get; set; }
        public int TenderId { get; set; }
        public string BidderId { get; set; } = string.Empty;
        public decimal Amount { get; set; }
        public string Currency { get; set; } = string.Empty;
        public string Proposal { get; set; } = string.Empty;
        public DateTime SubmittedAt { get; set; }
        public string Status { get; set; } = string.Empty;
    }
}