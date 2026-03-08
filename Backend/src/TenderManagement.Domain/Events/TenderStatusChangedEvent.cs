using MediatR;

namespace TenderManagement.Domain.Events
{
    public class TenderStatusChangedEvent : INotification
    {
        public int TenderId { get; }
        public string OldStatus { get; }
        public string NewStatus { get; }
        public DateTime ChangedAt { get; }

        public TenderStatusChangedEvent(int tenderId, string oldStatus, string newStatus, DateTime changedAt)
        {
            TenderId = tenderId;
            OldStatus = oldStatus;
            NewStatus = newStatus;
            ChangedAt = changedAt;
        }
    }
}