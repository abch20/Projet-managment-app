using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TenderManagement.Domain.Entities;

namespace TenderManagement.Infrastructure.Persistence.Configurations
{
    public class TenderConfiguration : IEntityTypeConfiguration<Tender>
    {
        public void Configure(EntityTypeBuilder<Tender> builder)
        {
            builder.HasKey(t => t.Id);
            builder.Property(t => t.Title).IsRequired().HasMaxLength(200);
            builder.Property(t => t.Description).HasMaxLength(1000);
            builder.Property(t => t.Requirements).HasMaxLength(2000);
            builder.HasMany(t => t.Bids).WithOne().HasForeignKey("TenderId");
        }
    }
}