namespace TenderManagement.Application.Common.Exceptions
{
    public class InvalidTransitionException : Exception
    {
        public InvalidTransitionException(string fromStatus, string toStatus)
            : base($"Invalid transition from {fromStatus} to {toStatus}.")
        {
        }
    }
}