namespace TenderManagement.Domain.Entities
{
    public class TenderStatusHistory
    {
        public int Id { get; set; }
        public int TenderId { get; set; }
        public int FromStatusId { get; set; }
        public int ToStatusId { get; set; }
        public DateTime ChangedAt { get; set; }
        public string ChangedBy { get; set; } = string.Empty;
        public string? Comments { get; set; }

        // Navigation
        public Tender Tender { get; set; } = null!;
        public TenderStatus FromStatus { get; set; } = null!;
        public TenderStatus ToStatus { get; set; } = null!;
    }
}