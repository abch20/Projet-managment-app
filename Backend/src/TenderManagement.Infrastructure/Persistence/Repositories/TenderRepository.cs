using Microsoft.EntityFrameworkCore;
using TenderManagement.Application.Common.Interfaces;
using TenderManagement.Domain.Entities;

namespace TenderManagement.Infrastructure.Persistence.Repositories
{
    public class TenderRepository : ITenderRepository
    {
        private readonly ApplicationDbContext _context;

        public TenderRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<Tender?> GetByIdAsync(int id)
        {
            return await _context.Tenders.FindAsync(id);
        }

        public async Task<IEnumerable<Tender>> GetAllAsync()
        {
            return await _context.Tenders.ToListAsync();
        }

        public async Task<IEnumerable<Tender>> GetByStatusAsync(string status)
        {
            return await _context.Tenders.Where(t => t.Status.ToString() == status).ToListAsync();
        }

        public async Task AddAsync(Tender tender)
        {
            await _context.Tenders.AddAsync(tender);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(Tender tender)
        {
            _context.Tenders.Update(tender);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var tender = await GetByIdAsync(id);
            if (tender != null)
            {
                _context.Tenders.Remove(tender);
                await _context.SaveChangesAsync();
            }
        }
    }
}