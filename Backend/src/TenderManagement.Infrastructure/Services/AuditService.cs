// PATH: TenderManagement.Infrastructure/Services/AuthService.cs

using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using TenderManagement.Application.Common.DTOs;
using TenderManagement.Application.Common.Exceptions;
using TenderManagement.Application.Common.Interfaces;
using TenderManagement.Domain.Entities;          // ← was Infrastructure.Identity, now Domain.Entities

namespace TenderManagement.Infrastructure.Services;

public class AuthService : IAuthService
{
    private readonly UserManager<AppUser>   _userManager;
    private readonly SignInManager<AppUser> _signInManager;
    private readonly RoleManager<AppRole>   _roleManager;
    private readonly ITokenService          _tokenService;
    private readonly IConfiguration         _config;

    public AuthService(
        UserManager<AppUser>   userManager,
        SignInManager<AppUser> signInManager,
        RoleManager<AppRole>   roleManager,
        ITokenService          tokenService,
        IConfiguration         config)
    {
        _userManager   = userManager;
        _signInManager = signInManager;
        _roleManager   = roleManager;
        _tokenService  = tokenService;
        _config        = config;
    }

    public async Task<AuthResponse> RegisterAsync(RegisterRequest req, CancellationToken ct = default)
    {
        if (req.Password != req.ConfirmPassword)
            throw new BusinessRuleException("Passwords do not match.");

        if (await _userManager.FindByEmailAsync(req.Email) is not null)
            throw new ConflictException($"Email '{req.Email}' is already registered.");

        var user = new AppUser
        {
            FirstName      = req.FirstName,
            LastName       = req.LastName,
            Email          = req.Email,
            UserName       = req.Email,
            Department     = req.Department,
            EmailConfirmed = true,
            IsActive       = true,
            CreatedAt      = DateTime.UtcNow,
        };

        var result = await _userManager.CreateAsync(user, req.Password);
        if (!result.Succeeded)
            throw new BusinessRuleException(string.Join(", ", result.Errors.Select(e => e.Description)));

        await _userManager.AddToRoleAsync(user, AppRole.Names.Analyst);

        return await BuildAuthResponseAsync(user);
    }

    public async Task<AuthResponse> LoginAsync(LoginRequest req, CancellationToken ct = default)
    {
        var user = await _userManager.FindByEmailAsync(req.Email)
            ?? throw new BusinessRuleException("Invalid email or password.");

        if (!user.IsActive)
            throw new ForbiddenException("This account has been deactivated.");

        var result = await _signInManager.CheckPasswordSignInAsync(user, req.Password, lockoutOnFailure: true);

        if (result.IsLockedOut)
            throw new ForbiddenException("Account locked. Try again later.");

        if (!result.Succeeded)
            throw new BusinessRuleException("Invalid email or password.");

        user.LastLoginAt = DateTime.UtcNow;
        await _userManager.UpdateAsync(user);

        return await BuildAuthResponseAsync(user);
    }

    public async Task<AuthResponse> RefreshTokenAsync(RefreshTokenRequest req, CancellationToken ct = default)
    {
        var principal = _tokenService.GetPrincipalFromExpiredToken(req.AccessToken)
            ?? throw new BusinessRuleException("Invalid access token.");

        var userId = principal.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value
                  ?? principal.FindFirst("sub")?.Value
            ?? throw new BusinessRuleException("Invalid token claims.");

        var user = await _userManager.FindByIdAsync(userId)
            ?? throw new NotFoundException("User", userId);

        if (user.RefreshToken != req.RefreshToken)
            throw new BusinessRuleException("Invalid refresh token.");

        if (user.RefreshTokenExpiresAt <= DateTime.UtcNow)
            throw new BusinessRuleException("Refresh token expired. Please log in again.");

        return await BuildAuthResponseAsync(user);
    }

    public async Task ChangePasswordAsync(string userId, ChangePasswordRequest req, CancellationToken ct = default)
    {
        if (req.NewPassword != req.ConfirmNewPassword)
            throw new BusinessRuleException("New passwords do not match.");

        var user = await _userManager.FindByIdAsync(userId)
            ?? throw new NotFoundException("User", userId);

        var result = await _userManager.ChangePasswordAsync(user, req.CurrentPassword, req.NewPassword);
        if (!result.Succeeded)
            throw new BusinessRuleException(string.Join(", ", result.Errors.Select(e => e.Description)));

        user.RefreshToken = null;
        user.RefreshTokenExpiresAt = null;
        await _userManager.UpdateAsync(user);
    }

    public async Task ForgotPasswordAsync(ForgotPasswordRequest req, CancellationToken ct = default)
    {
        var user = await _userManager.FindByEmailAsync(req.Email);
        if (user is null || !user.IsActive) return; // silent — don't reveal if email exists

        var token = await _userManager.GeneratePasswordResetTokenAsync(user);
        Console.WriteLine($"[DEV] Reset token for {req.Email}: {token}");
        // TODO: send email with token
    }

    public async Task ResetPasswordAsync(ResetPasswordRequest req, CancellationToken ct = default)
    {
        if (req.NewPassword != req.ConfirmNewPassword)
            throw new BusinessRuleException("Passwords do not match.");

        var user = await _userManager.FindByEmailAsync(req.Email)
            ?? throw new NotFoundException("User", req.Email);

        var result = await _userManager.ResetPasswordAsync(user, req.Token, req.NewPassword);
        if (!result.Succeeded)
            throw new BusinessRuleException(string.Join(", ", result.Errors.Select(e => e.Description)));
    }

    public async Task AssignRoleAsync(AssignRoleRequest req, CancellationToken ct = default)
    {
        var user = await _userManager.FindByIdAsync(req.UserId)
            ?? throw new NotFoundException("User", req.UserId);

        if (!await _roleManager.RoleExistsAsync(req.RoleName))
            throw new BusinessRuleException($"Role '{req.RoleName}' does not exist.");

        var currentRoles = await _userManager.GetRolesAsync(user);
        await _userManager.RemoveFromRolesAsync(user, currentRoles);
        await _userManager.AddToRoleAsync(user, req.RoleName);
    }

    public async Task RevokeRefreshTokenAsync(string userId, CancellationToken ct = default)
    {
        var user = await _userManager.FindByIdAsync(userId)
            ?? throw new NotFoundException("User", userId);

        user.RefreshToken = null;
        user.RefreshTokenExpiresAt = null;
        await _userManager.UpdateAsync(user);
    }

    public async Task<IEnumerable<UserListDto>> GetAllUsersAsync(CancellationToken ct = default)
    {
        var users  = await _userManager.Users.ToListAsync(ct);
        var result = new List<UserListDto>();

        foreach (var user in users)
        {
            var roles = await _userManager.GetRolesAsync(user);
            result.Add(new UserListDto(
                user.Id, user.Email!, user.FullName,
                user.Department, user.IsActive, user.CreatedAt,
                roles.ToList()
            ));
        }

        return result;
    }

    public async Task<UserInfo?> GetUserByIdAsync(string userId, CancellationToken ct = default)
    {
        var user = await _userManager.FindByIdAsync(userId);
        if (user is null) return null;

        var roles = await _userManager.GetRolesAsync(user);
        return new UserInfo(user.Id, user.Email!, user.FullName, user.Department, roles.ToList());
    }

    private async Task<AuthResponse> BuildAuthResponseAsync(AppUser user)
    {
        var roles        = await _userManager.GetRolesAsync(user);
        var accessToken  = _tokenService.GenerateAccessToken(user, roles);
        var refreshToken = _tokenService.GenerateRefreshToken();
        var expiryDays   = int.Parse(_config["Jwt:RefreshTokenExpiryInDays"] ?? "7");

        user.RefreshToken          = refreshToken;
        user.RefreshTokenExpiresAt = DateTime.UtcNow.AddDays(expiryDays);
        await _userManager.UpdateAsync(user);

        return new AuthResponse(
            AccessToken:  accessToken,
            RefreshToken: refreshToken,
            ExpiresAt:    DateTime.UtcNow.AddMinutes(int.Parse(_config["Jwt:ExpiryInMinutes"] ?? "60")),
            User:         new UserInfo(user.Id, user.Email!, user.FullName, user.Department, roles.ToList())
        );
    }
}