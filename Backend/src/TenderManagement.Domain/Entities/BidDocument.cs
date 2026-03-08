namespace TenderManagement.Domain.Entities
{
    public class BidDocument
    {
        public int Id { get; set; }
        public int BidId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string FilePath { get; set; } = string.Empty;
        public string ContentType { get; set; } = string.Empty;
        public long FileSize { get; set; }
        public DateTime UploadedAt { get; set; }

        // Navigation
        public Bid Bid { get; set; } = null!;
    }
}