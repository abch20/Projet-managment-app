namespace TenderManagement.Application.Workflow.DTOs
{
    public class TransitionDto
    {
        public string FromStatus { get; set; } = string.Empty;
        public string ToStatus { get; set; } = string.Empty;
        public DateTime TransitionDate { get; set; }
        public string? Comments { get; set; }
    }
}