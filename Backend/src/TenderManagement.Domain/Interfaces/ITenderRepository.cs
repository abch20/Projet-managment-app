using TenderManagement.Domain.Entities;

namespace TenderManagement.Domain.Interfaces
{
    public interface ITenderRepository : IRepository<Tender>
    {
        Task<IEnumerable<Tender>> GetTendersByStatusAsync(TenderStatus status);
        Task<Tender?> GetTenderWithBidsAsync(int id);
    }
}