using Microsoft.EntityFrameworkCore;
using TenderManagement.Application.Common.Interfaces;
using TenderManagement.Domain.Entities;

namespace TenderManagement.Infrastructure.Services
{
    public class AuditService : IAuditService
    {
        private readonly ApplicationDbContext _context;

        public AuditService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task LogAsync(AuditLog auditLog)
        {
            await _context.AuditLogs.AddAsync(auditLog);
            await _context.SaveChangesAsync();
        }

        public async Task<IEnumerable<AuditLog>> GetLogsAsync(int entityId, string entityType)
        {
            return await _context.AuditLogs
                .Where(a => a.EntityId == entityId && a.EntityType == entityType)
                .ToListAsync();
        }
    }
}