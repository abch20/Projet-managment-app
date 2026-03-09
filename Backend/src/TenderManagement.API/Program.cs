// PATH: TenderManagement.API/Program.cs
// REPLACE your existing Program.cs with this.

using System.Text;
using FluentValidation;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using TenderManagement.API.Middlewares;
using TenderManagement.Application.Common.Behaviors;
using TenderManagement.Application.Common.Interfaces;
using TenderManagement.Domain.Entities;
using TenderManagement.Infrastructure.Persistence;
using TenderManagement.Infrastructure.Persistence.Repositories;
using TenderManagement.Infrastructure.Services;

var builder = WebApplication.CreateBuilder(args);

// ═════════════════════════════════════════════════════════════════════════════
// PHASE 1: SERVICE REGISTRATION
// ═════════════════════════════════════════════════════════════════════════════

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddHttpContextAccessor(); // ← Required for CurrentUserService

// ─── Swagger with JWT support ─────────────────────────────────────────────
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "Tender Management API", Version = "v1" });

    // Adds the "Authorize" button in Swagger UI so you can paste your token
    var securityScheme = new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Description = "Enter: Bearer {your JWT token}",
        In = ParameterLocation.Header,
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "Bearer" }
    };
    c.AddSecurityDefinition("Bearer", securityScheme);
    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        { securityScheme, Array.Empty<string>() }
    });
});

// ─── Database ──────────────────────────────────────────────────────────────
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        b => b.MigrationsAssembly("TenderManagement.Infrastructure")
    ));

// ─── ASP.NET Identity ─────────────────────────────────────────────────────
// This wires up UserManager, SignInManager, RoleManager, and all their dependencies
builder.Services.AddIdentity<AppUser, AppRole>(options =>
{
    // Password rules
    options.Password.RequireDigit = true;
    options.Password.RequiredLength = 8;
    options.Password.RequireUppercase = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireNonAlphanumeric = false; // set true for production

    // Lockout: lock account after 5 failed logins for 15 minutes
    options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(15);
    options.Lockout.MaxFailedAccessAttempts = 5;
    options.Lockout.AllowedForNewUsers = true;

    // Require unique emails
    options.User.RequireUniqueEmail = true;

    // Don't require email confirmation for now (set to true in production)
    options.SignIn.RequireConfirmedEmail = false;
})
.AddEntityFrameworkStores<ApplicationDbContext>() // ← uses our DB context
.AddDefaultTokenProviders();                       // ← for password reset tokens

// ─── JWT Authentication ────────────────────────────────────────────────────
// This replaces Identity's cookie-based auth with JWT
builder.Services.AddAuthentication(options =>
{
    // Override Identity's default cookie scheme with JWT
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!)),
        ClockSkew = TimeSpan.Zero // Don't allow 5-min grace period after expiry
    };

    // Make 401/403 responses return JSON instead of HTML redirect
    options.Events = new JwtBearerEvents
    {
        OnChallenge = async context =>
        {
            context.HandleResponse();
            context.Response.StatusCode = 401;
            context.Response.ContentType = "application/json";
            await context.Response.WriteAsync(
                """{"status":401,"message":"Authentication required. Provide a valid Bearer token."}""");
        },
        OnForbidden = async context =>
        {
            context.Response.StatusCode = 403;
            context.Response.ContentType = "application/json";
            await context.Response.WriteAsync(
                """{"status":403,"message":"You do not have permission to perform this action."}""");
        }
    };
});

builder.Services.AddAuthorization();

// ─── CORS ──────────────────────────────────────────────────────────────────
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
        policy.WithOrigins(
            "http://localhost:3000",
            "http://localhost:5173",
            "https://yourdomain.dz"
        )
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials());
});

// ─── MediatR ──────────────────────────────────────────────────────────────
builder.Services.AddMediatR(cfg =>
{
    cfg.RegisterServicesFromAssembly(
        typeof(TenderManagement.Application.Tenders.CreateTenderCommand).Assembly);
    cfg.AddOpenBehavior(typeof(ValidationBehavior<,>));
});

// ─── FluentValidation ─────────────────────────────────────────────────────
builder.Services.AddValidatorsFromAssembly(
    typeof(TenderManagement.Application.Tenders.Validators.CreateTenderCommandValidator).Assembly);

// ─── Repositories & UoW ───────────────────────────────────────────────────
builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();
builder.Services.AddScoped<ITenderRepository, TenderRepository>();
builder.Services.AddScoped<IProjectRepository, ProjectRepository>();
builder.Services.AddScoped<IBidRepository, BidRepository>();
builder.Services.AddScoped<IBidderRepository, BidderRepository>();

// ─── Application Services ─────────────────────────────────────────────────
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<ITokenService, TokenService>();
builder.Services.AddScoped<ICurrentUserService, CurrentUserService>();
// builder.Services.AddScoped<INotificationService, NotificationService>();
// builder.Services.AddScoped<IAuditService, AuditService>();

// ─── SignalR ───────────────────────────────────────────────────────────────
builder.Services.AddSignalR();

// ─── Health Checks ─────────────────────────────────────────────────────────
builder.Services.AddHealthChecks()
    .AddDbContextCheck<ApplicationDbContext>();

// ═════════════════════════════════════════════════════════════════════════════
// PHASE 2: MIDDLEWARE PIPELINE (ORDER IS CRITICAL — don't rearrange)
// ═════════════════════════════════════════════════════════════════════════════

var app = builder.Build();

// 1. Global exception handler — wraps everything, must be first
app.UseMiddleware<ExceptionMiddleware>();

// 2. Swagger
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Tender Management API v1");
        c.RoutePrefix = string.Empty; // Serve Swagger at root: https://localhost:PORT/
    });
}

// 3. HTTPS
app.UseHttpsRedirection();

// 4. CORS — before auth
app.UseCors("AllowFrontend");

// 5. Authentication then Authorization — NEVER swap these
app.UseAuthentication();
app.UseAuthorization();

// 6. Controllers
app.MapControllers();

// 7. SignalR
// app.MapHub<NotificationHub>("/hubs/notifications");

// 8. Health check
app.MapHealthChecks("/health");

// ─── Seed DB on startup (dev only) ─────────────────────────────────────────
if (app.Environment.IsDevelopment())
{
    using var scope = app.Services.CreateScope();
    var db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
    var userManager = scope.ServiceProvider.GetRequiredService<UserManager<AppUser>>();
    var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<AppRole>>(); // ✅ add

    await db.Database.MigrateAsync();
    await SeedAdminUserAsync(userManager, roleManager); // ✅ update call
}

app.Run();

// ─── Seed default admin user ────────────────────────────────────────────────
static async Task SeedAdminUserAsync(
    UserManager<AppUser> userManager,
    RoleManager<AppRole> roleManager)
{
    const string adminEmail = "admin@tender.dz";

    // Ensure Admin role exists before assigning it
    if (!await roleManager.RoleExistsAsync(AppRole.Names.Admin))
    {
        await roleManager.CreateAsync(new AppRole
        {
            Name = AppRole.Names.Admin,
            NormalizedName = AppRole.Names.Admin.ToUpperInvariant(),
            Description = "Full system access"
        });
    }

    if (await userManager.FindByEmailAsync(adminEmail) is not null)
        return;

    var admin = new AppUser
    {
        FirstName = "System",
        LastName = "Admin",
        Email = adminEmail,
        UserName = adminEmail,
        EmailConfirmed = true,
        IsActive = true,
        CreatedAt = DateTime.UtcNow
    };

    await userManager.CreateAsync(admin, "Admin@123456");
    await userManager.AddToRoleAsync(admin, AppRole.Names.Admin);

    Console.WriteLine("[SEED] Admin user created: admin@tender.dz / Admin@123456");
}