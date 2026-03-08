using System;

namespace TenderManagement.Domain.Events
{
    public class TenderCreatedEvent
    {
        public int TenderId { get; }
        public string Title { get; }
        public DateTime CreatedAt { get; }

        public TenderCreatedEvent(int tenderId, string title, DateTime createdAt)
        {
            TenderId = tenderId;
            Title = title;
            CreatedAt = createdAt;
        }
    }
}