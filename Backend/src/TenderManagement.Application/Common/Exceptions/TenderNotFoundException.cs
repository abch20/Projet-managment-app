namespace TenderManagement.Application.Common.Exceptions
{
    public class TenderNotFoundException : Exception
    {
        public TenderNotFoundException(int tenderId)
            : base($"Tender with id {tenderId} was not found.")
        {
        }
    }
}