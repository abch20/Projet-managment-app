using MediatR;
using TenderManagement.Application.Common.Exceptions;
using TenderManagement.Application.Common.Interfaces;

namespace TenderManagement.Application.Workflow.Handlers
{
    public class TransitionStatusHandler : IRequestHandler<TransitionStatusCommand>
    {
        private readonly ITenderRepository _tenderRepository;
        private readonly IWorkflowService _workflowService;

        public TransitionStatusHandler(ITenderRepository tenderRepository, IWorkflowService workflowService)
        {
            _tenderRepository = tenderRepository;
            _workflowService = workflowService;
        }

        public async Task Handle(TransitionStatusCommand request, CancellationToken cancellationToken)
        {
            var tender = await _tenderRepository.GetByIdAsync(request.TenderId);
            if (tender == null)
                throw new TenderNotFoundException(request.TenderId);

            var canTransition = await _workflowService.CanTransitionAsync(request.TenderId, tender.Status.ToString(), request.ToStatus);
            if (!canTransition)
                throw new InvalidTransitionException(tender.Status.ToString(), request.ToStatus);

            await _workflowService.TransitionAsync(request.TenderId, request.ToStatus);
        }
    }
}