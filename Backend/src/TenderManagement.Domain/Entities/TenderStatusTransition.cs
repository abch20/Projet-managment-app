namespace TenderManagement.Domain.Entities
{
    public class TenderStatusTransition
    {
        public int Id { get; set; }
        public int FromStatusId { get; set; }
        public int ToStatusId { get; set; }
        public bool IsAllowed { get; set; } = true;

        // Navigation
        public TenderStatus FromStatus { get; set; } = null!;
        public TenderStatus ToStatus { get; set; } = null!;
    }
}