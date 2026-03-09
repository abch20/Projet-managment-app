// PATH: TenderManagement.API/Controllers/AuthController.cs

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TenderManagement.Application.Common.DTOs;
using TenderManagement.Application.Common.Interfaces;
using TenderManagement.Domain.Entities;          // ← was Infrastructure.Identity, now Domain.Entities

namespace TenderManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService        _authService;
    private readonly ICurrentUserService _currentUser;

    public AuthController(IAuthService authService, ICurrentUserService currentUser)
    {
        _authService  = authService;
        _currentUser  = currentUser;
    }

    [HttpPost("register")]
    [AllowAnonymous]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request, CancellationToken ct)
        => Ok(await _authService.RegisterAsync(request, ct));

    [HttpPost("login")]
    [AllowAnonymous]
    public async Task<IActionResult> Login([FromBody] LoginRequest request, CancellationToken ct)
        => Ok(await _authService.LoginAsync(request, ct));

    [HttpPost("refresh")]
    [AllowAnonymous]
    public async Task<IActionResult> Refresh([FromBody] RefreshTokenRequest request, CancellationToken ct)
        => Ok(await _authService.RefreshTokenAsync(request, ct));

    [HttpPost("forgot-password")]
    [AllowAnonymous]
    public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordRequest request, CancellationToken ct)
    {
        await _authService.ForgotPasswordAsync(request, ct);
        return Ok(new { message = "If this email exists, a reset link has been sent." });
    }

    [HttpPost("reset-password")]
    [AllowAnonymous]
    public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordRequest request, CancellationToken ct)
    {
        await _authService.ResetPasswordAsync(request, ct);
        return Ok(new { message = "Password reset successfully." });
    }

    [HttpGet("me")]
    [Authorize]
    public async Task<IActionResult> Me(CancellationToken ct)
    {
        var user = await _authService.GetUserByIdAsync(_currentUser.UserId!, ct);
        return user is null ? NotFound() : Ok(user);
    }

    [HttpPost("change-password")]
    [Authorize]
    public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequest request, CancellationToken ct)
    {
        await _authService.ChangePasswordAsync(_currentUser.UserId!, request, ct);
        return Ok(new { message = "Password changed. Please log in again." });
    }

    [HttpPost("logout")]
    [Authorize]
    public async Task<IActionResult> Logout(CancellationToken ct)
    {
        await _authService.RevokeRefreshTokenAsync(_currentUser.UserId!, ct);
        return Ok(new { message = "Logged out successfully." });
    }

    [HttpGet("users")]
    [Authorize(Roles = AppRole.Names.Admin)]
    public async Task<IActionResult> GetAllUsers(CancellationToken ct)
        => Ok(await _authService.GetAllUsersAsync(ct));

    [HttpGet("users/{id}")]
    [Authorize(Roles = AppRole.Names.Admin)]
    public async Task<IActionResult> GetUserById(string id, CancellationToken ct)
    {
        var user = await _authService.GetUserByIdAsync(id, ct);
        return user is null ? NotFound() : Ok(user);
    }

    [HttpPost("assign-role")]
    [Authorize(Roles = AppRole.Names.Admin)]
    public async Task<IActionResult> AssignRole([FromBody] AssignRoleRequest request, CancellationToken ct)
    {
        await _authService.AssignRoleAsync(request, ct);
        return Ok(new { message = $"Role '{request.RoleName}' assigned successfully." });
    }
}