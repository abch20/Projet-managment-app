using MediatR;

namespace TenderManagement.Application.Workflow.Commands
{
    public class TransitionStatusCommand : IRequest
    {
        public int TenderId { get; set; }
        public string ToStatus { get; set; } = string.Empty;
    }
}