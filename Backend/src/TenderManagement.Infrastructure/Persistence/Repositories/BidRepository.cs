using Microsoft.EntityFrameworkCore;
using TenderManagement.Domain.Entities;

namespace TenderManagement.Infrastructure.Persistence.Repositories
{
    public class BidRepository
    {
        private readonly ApplicationDbContext _context;

        public BidRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<Bid?> GetByIdAsync(int id)
        {
            return await _context.Bids.FindAsync(id);
        }

        public async Task<IEnumerable<Bid>> GetAllAsync()
        {
            return await _context.Bids.ToListAsync();
        }

        public async Task<IEnumerable<Bid>> GetByTenderIdAsync(int tenderId)
        {
            return await _context.Bids.Where(b => b.TenderId == tenderId).ToListAsync();
        }

        public async Task AddAsync(Bid bid)
        {
            await _context.Bids.AddAsync(bid);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(Bid bid)
        {
            _context.Bids.Update(bid);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var bid = await GetByIdAsync(id);
            if (bid != null)
            {
                _context.Bids.Remove(bid);
                await _context.SaveChangesAsync();
            }
        }
    }
}