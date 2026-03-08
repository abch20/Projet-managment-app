namespace TenderManagement.Domain.Entities
{
    public class TenderDocument
    {
        public int Id { get; set; }
        public int TenderId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string FilePath { get; set; } = string.Empty;
        public string ContentType { get; set; } = string.Empty;
        public long FileSize { get; set; }
        public DateTime UploadedAt { get; set; }
        public string UploadedBy { get; set; } = string.Empty;

        // Navigation
        public Tender Tender { get; set; } = null!;
    }
}