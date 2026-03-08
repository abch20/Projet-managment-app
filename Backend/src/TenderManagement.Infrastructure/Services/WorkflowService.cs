using TenderManagement.Application.Common.Interfaces;
using TenderManagement.Domain.Entities;
using TenderManagement.Domain.Enums;

namespace TenderManagement.Infrastructure.Services
{
    public class WorkflowService : IWorkflowService
    {
        private readonly ApplicationDbContext _context;

        public WorkflowService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<bool> CanTransitionAsync(int tenderId, string fromStatus, string toStatus)
        {
            // Simple logic: allow transitions based on status
            var allowedTransitions = new Dictionary<string, List<string>>
            {
                { "Draft", new List<string> { "Published" } },
                { "Published", new List<string> { "Open", "Cancelled" } },
                { "Open", new List<string> { "Closed" } },
                { "Closed", new List<string> { "Awarded", "Cancelled" } }
            };

            if (allowedTransitions.ContainsKey(fromStatus))
            {
                return allowedTransitions[fromStatus].Contains(toStatus);
            }

            return false;
        }

        public async Task TransitionAsync(int tenderId, string toStatus)
        {
            var tender = await _context.Tenders.FindAsync(tenderId);
            if (tender != null)
            {
                var oldStatus = tender.Status.ToString();
                // Update status - assuming TenderStatus is enum
                if (Enum.TryParse<TenderStatusCode>(toStatus, out var statusCode))
                {
                    tender.Status = statusCode;
                    _context.Tenders.Update(tender);
                    await _context.SaveChangesAsync();
                }
            }
        }
    }
}