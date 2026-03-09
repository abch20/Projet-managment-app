// PATH: TenderManagement.Application/Common/Interfaces/IAuthInterfaces.cs

using TenderManagement.Application.Common.DTOs;
using TenderManagement.Domain.Entities;          // ← was Infrastructure.Identity, now Domain.Entities

namespace TenderManagement.Application.Common.Interfaces;

public interface ITokenService
{
    string GenerateAccessToken(AppUser user, IList<string> roles);
    string GenerateRefreshToken();
    System.Security.Claims.ClaimsPrincipal? GetPrincipalFromExpiredToken(string token);
}

public interface ICurrentUserService
{
    string? UserId { get; }
    string? Email { get; }
    string? FullName { get; }
    IEnumerable<string> Roles { get; }
    bool IsAuthenticated { get; }
    bool IsInRole(string role);
}

public interface IAuthService
{
    Task<AuthResponse> RegisterAsync(RegisterRequest request, CancellationToken ct = default);
    Task<AuthResponse> LoginAsync(LoginRequest request, CancellationToken ct = default);
    Task<AuthResponse> RefreshTokenAsync(RefreshTokenRequest request, CancellationToken ct = default);
    Task ChangePasswordAsync(string userId, ChangePasswordRequest request, CancellationToken ct = default);
    Task ForgotPasswordAsync(ForgotPasswordRequest request, CancellationToken ct = default);
    Task ResetPasswordAsync(ResetPasswordRequest request, CancellationToken ct = default);
    Task AssignRoleAsync(AssignRoleRequest request, CancellationToken ct = default);
    Task RevokeRefreshTokenAsync(string userId, CancellationToken ct = default);
    Task<IEnumerable<UserListDto>> GetAllUsersAsync(CancellationToken ct = default);
    Task<UserInfo?> GetUserByIdAsync(string userId, CancellationToken ct = default);
}