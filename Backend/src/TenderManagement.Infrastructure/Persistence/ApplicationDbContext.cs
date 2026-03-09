// PATH: TenderManagement.Infrastructure/Persistence/ApplicationDbContext.cs

using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using TenderManagement.Domain.Entities;          // ← was Infrastructure.Identity, now Domain.Entities

namespace TenderManagement.Infrastructure.Persistence;

public class ApplicationDbContext : IdentityDbContext<AppUser, AppRole, string>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

    public DbSet<Tender> Tenders => Set<Tender>();
    public DbSet<TenderLot> TenderLots => Set<TenderLot>();
    public DbSet<TenderDocument> TenderDocuments => Set<TenderDocument>();
    public DbSet<TenderStatusHistory> TenderStatusHistories => Set<TenderStatusHistory>();
    public DbSet<Bidder> Bidders => Set<Bidder>();
    public DbSet<Bid> Bids => Set<Bid>();
    public DbSet<BidDocument> BidDocuments => Set<BidDocument>();
    public DbSet<Project> Projects => Set<Project>();
    public DbSet<ProjectMember> ProjectMembers => Set<ProjectMember>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);

        builder.Entity<AppUser>().ToTable("Users");
        builder.Entity<AppRole>().ToTable("Roles");
        builder.Entity<Microsoft.AspNetCore.Identity.IdentityUserRole<string>>().ToTable("UserRoles");
        builder.Entity<Microsoft.AspNetCore.Identity.IdentityUserClaim<string>>().ToTable("UserClaims");
        builder.Entity<Microsoft.AspNetCore.Identity.IdentityUserLogin<string>>().ToTable("UserLogins");
        builder.Entity<Microsoft.AspNetCore.Identity.IdentityRoleClaim<string>>().ToTable("RoleClaims");
        builder.Entity<Microsoft.AspNetCore.Identity.IdentityUserToken<string>>().ToTable("UserTokens");

        builder.Entity<AppUser>(b =>
        {
            b.Property(u => u.FirstName).IsRequired().HasMaxLength(100);
            b.Property(u => u.LastName).IsRequired().HasMaxLength(100);
            b.Property(u => u.Department).HasMaxLength(100);
        });

        builder.Entity<AppRole>().HasData(
            new AppRole { Id = "1", Name = AppRole.Names.Admin,   NormalizedName = "ADMIN",   Description = "Full system access" },
            new AppRole { Id = "2", Name = AppRole.Names.Manager, NormalizedName = "MANAGER", Description = "Manage tenders and bids" },
            new AppRole { Id = "3", Name = AppRole.Names.Analyst, NormalizedName = "ANALYST", Description = "Read-only access" },
            new AppRole { Id = "4", Name = AppRole.Names.Bidder,  NormalizedName = "BIDDER",  Description = "Submit bids on tenders" }
        );
    }
}