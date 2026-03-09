// PATH: TenderManagement.Application/Common/DTOs/AuthDtos.cs

namespace TenderManagement.Application.Common.DTOs;

// ─── REQUESTS ────────────────────────────────────────────────────────────────

public record RegisterRequest(
    string FirstName,
    string LastName,
    string Email,
    string Password,
    string ConfirmPassword,
    string? Department
);

public record LoginRequest(
    string Email,
    string Password
);

public record RefreshTokenRequest(
    string AccessToken,
    string RefreshToken
);

public record ChangePasswordRequest(
    string CurrentPassword,
    string NewPassword,
    string ConfirmNewPassword
);

public record ForgotPasswordRequest(string Email);

public record ResetPasswordRequest(
    string Email,
    string Token,
    string NewPassword,
    string ConfirmNewPassword
);

// Admin-only: assign a role to a user
public record AssignRoleRequest(
    string UserId,
    string RoleName
);

// ─── RESPONSES ───────────────────────────────────────────────────────────────

public record AuthResponse(
    string AccessToken,
    string RefreshToken,
    DateTime ExpiresAt,
    UserInfo User
);

public record UserInfo(
    string Id,
    string Email,
    string FullName,
    string? Department,
    List<string> Roles
);

public record UserListDto(
    string Id,
    string Email,
    string FullName,
    string? Department,
    bool IsActive,
    DateTime CreatedAt,
    List<string> Roles
);