using System;

namespace TenderManagement.Domain.Events
{
    public class BidSubmittedEvent
    {
        public int BidId { get; }
        public int TenderId { get; }
        public int BidderId { get; }
        public DateTime SubmittedAt { get; }

        public BidSubmittedEvent(int bidId, int tenderId, int bidderId, DateTime submittedAt)
        {
            BidId = bidId;
            TenderId = tenderId;
            BidderId = bidderId;
            SubmittedAt = submittedAt;
        }
    }
}