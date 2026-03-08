using TenderManagement.Domain.Entities;

namespace TenderManagement.Application.Common.Interfaces
{
    public interface IAuditService
    {
        Task LogAsync(AuditLog auditLog);
        Task<IEnumerable<AuditLog>> GetLogsAsync(int entityId, string entityType);
    }
}