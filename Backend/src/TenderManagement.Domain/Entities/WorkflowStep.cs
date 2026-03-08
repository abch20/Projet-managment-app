using System;

namespace TenderManagement.Domain.Entities
{
    public class WorkflowStep
    {
        public int Id { get; set; }
        public int WorkflowId { get; set; }
        public string StepName { get; set; } = string.Empty;
        public string AssignedTo { get; set; } = string.Empty; // User role or ID
        public bool IsCompleted { get; set; } = false;
        public DateTime? CompletedAt { get; set; }

        // Navigation properties
        public Workflow Workflow { get; set; } = null!;
    }
}