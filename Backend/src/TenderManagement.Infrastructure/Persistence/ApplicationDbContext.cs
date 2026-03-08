using Microsoft.EntityFrameworkCore;
using TenderManagement.Domain.Entities;
using TenderManagement.Infrastructure.Persistence.Configurations;

namespace TenderManagement.Infrastructure.Persistence
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Tender> Tenders { get; set; }
        public DbSet<TenderLot> TenderLots { get; set; }
        public DbSet<TenderStatus> TenderStatuses { get; set; }
        public DbSet<TenderStatusHistory> TenderStatusHistories { get; set; }
        public DbSet<TenderStatusTransition> TenderStatusTransitions { get; set; }
        public DbSet<TenderDocument> TenderDocuments { get; set; }
        public DbSet<Project> Projects { get; set; }
        public DbSet<ProjectLot> ProjectLots { get; set; }
        public DbSet<ProjectMember> ProjectMembers { get; set; }
        public DbSet<ProjectContact> ProjectContacts { get; set; }
        public DbSet<Bid> Bids { get; set; }
        public DbSet<BidDocument> BidDocuments { get; set; }
        public DbSet<Bidder> Bidders { get; set; }
        public DbSet<AuditLog> AuditLogs { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Apply configurations
            modelBuilder.ApplyConfiguration(new TenderConfiguration());
            modelBuilder.ApplyConfiguration(new TenderStatusConfiguration());
            modelBuilder.ApplyConfiguration(new ProjectConfiguration());
            modelBuilder.ApplyConfiguration(new BidConfiguration());
        }
    }
}