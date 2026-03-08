using MediatR;

namespace TenderManagement.Domain.Events
{
    public class TenderWonEvent : INotification
    {
        public int TenderId { get; }
        public int WinningBidId { get; }
        public DateTime WonAt { get; }

        public TenderWonEvent(int tenderId, int winningBidId, DateTime wonAt)
        {
            TenderId = tenderId;
            WinningBidId = winningBidId;
            WonAt = wonAt;
        }
    }
}