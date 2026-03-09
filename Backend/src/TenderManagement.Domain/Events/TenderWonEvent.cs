namespace TenderManagement.Domain.Events;

public record TenderStatusChangedEvent(
    string TenderId,
    string OldStatus,
    string NewStatus,
    DateTime ChangedAt
);