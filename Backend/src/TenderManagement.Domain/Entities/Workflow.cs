using System;
using TenderManagement.Domain.Enums;

namespace TenderManagement.Domain.Entities
{
    public class Workflow
    {
        public int Id { get; set; }
        public int TenderId { get; set; }
        public WorkflowStatus Status { get; set; } = WorkflowStatus.Pending;
        public string CurrentStep { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public DateTime? CompletedAt { get; set; }

        // Navigation properties
        public Tender Tender { get; set; } = null!;
        public ICollection<WorkflowStep> Steps { get; set; } = new List<WorkflowStep>();
    }
}