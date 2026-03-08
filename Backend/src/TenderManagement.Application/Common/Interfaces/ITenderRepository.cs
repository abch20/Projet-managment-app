using TenderManagement.Domain.Entities;

namespace TenderManagement.Application.Common.Interfaces
{
    public interface ITenderRepository
    {
        Task<Tender?> GetByIdAsync(int id);
        Task<IEnumerable<Tender>> GetAllAsync();
        Task<IEnumerable<Tender>> GetByStatusAsync(string status);
        Task AddAsync(Tender tender);
        Task UpdateAsync(Tender tender);
        Task DeleteAsync(int id);
    }
}