namespace TenderManagement.Application.Common.Interfaces
{
    public interface IWorkflowService
    {
        Task<bool> CanTransitionAsync(int tenderId, string fromStatus, string toStatus);
        Task TransitionAsync(int tenderId, string toStatus);
    }
}