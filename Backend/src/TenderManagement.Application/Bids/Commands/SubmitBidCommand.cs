using MediatR;

namespace TenderManagement.Application.Bids.Commands
{
    public class SubmitBidCommand : IRequest
    {
        public int TenderId { get; set; }
        public string BidderId { get; set; } = string.Empty;
        public decimal Amount { get; set; }
        public string Currency { get; set; } = string.Empty;
        public string Proposal { get; set; } = string.Empty;
        public List<string> Documents { get; set; } = new List<string>();
    }
}