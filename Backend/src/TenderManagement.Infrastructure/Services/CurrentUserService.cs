using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using TenderManagement.Application.Common.Interfaces;

namespace TenderManagement.Infrastructure.Services;

/// <summary>
/// Reads the current user's identity from the HTTP request context.
///
/// HOW IT WORKS:
///   1. JWT middleware validates the token and populates HttpContext.User (ClaimsPrincipal)
///   2. ClaimsPrincipal is a collection of Claims (key-value pairs from the token)
///   3. We just read those claims here
///
/// WHY this pattern:
///   Application/Domain layers have NO reference to HttpContext (they're framework-agnostic).
///   This service bridges that gap — app layer depends on ICurrentUserService interface,
///   infrastructure provides the actual HTTP-aware implementation.
/// </summary>
public class CurrentUserService : ICurrentUserService
{
    private readonly ClaimsPrincipal? _user;

    public CurrentUserService(IHttpContextAccessor httpContextAccessor)
    {
        _user = httpContextAccessor.HttpContext?.User;
    }

    // sub claim = the Subject = userId (set in TokenService.GenerateAccessToken)
    public string? UserId => _user?.FindFirstValue(ClaimTypes.NameIdentifier)
                           ?? _user?.FindFirstValue("sub");

    public string? Email => _user?.FindFirstValue(ClaimTypes.Email)
                          ?? _user?.FindFirstValue("email");

    public string? FullName => _user?.FindFirstValue(ClaimTypes.Name);

    public IEnumerable<string> Roles =>
        _user?.FindAll(ClaimTypes.Role).Select(c => c.Value) ?? Enumerable.Empty<string>();

    public bool IsAuthenticated => _user?.Identity?.IsAuthenticated ?? false;

    public bool IsInRole(string role) => _user?.IsInRole(role) ?? false;
}