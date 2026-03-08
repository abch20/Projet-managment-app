using System;
using TenderManagement.Domain.Enums;

namespace TenderManagement.Domain.Entities
{
    public class Project
    {
        public int Id { get; set; }
        public int TenderId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public ProjectStatus Status { get; set; } = ProjectStatus.Planning;
        public DateTime StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }

        // Navigation properties
        public Tender Tender { get; set; } = null!;
    }
}