using TenderManagement.Application.Common.Interfaces;

namespace TenderManagement.Infrastructure.Services
{
    public class NotificationService : INotificationService
    {
        public async Task SendNotificationAsync(string userId, string message)
        {
            // Implement SignalR notification
            // For now, just log
            Console.WriteLine($"Notification to {userId}: {message}");
            await Task.CompletedTask;
        }

        public async Task SendEmailAsync(string email, string subject, string body)
        {
            // Implement email sending
            // For now, just log
            Console.WriteLine($"Email to {email}: {subject} - {body}");
            await Task.CompletedTask;
        }
    }
}