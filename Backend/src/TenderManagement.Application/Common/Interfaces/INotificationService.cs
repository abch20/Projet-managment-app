namespace TenderManagement.Application.Common.Interfaces
{
    public interface INotificationService
    {
        Task SendNotificationAsync(string userId, string message);
        Task SendEmailAsync(string email, string subject, string body);
    }
}