using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TenderManagement.Domain.Entities;

namespace TenderManagement.Infrastructure.Persistence.Configurations
{
    public class TenderStatusConfiguration : IEntityTypeConfiguration<TenderStatus>
    {
        public void Configure(EntityTypeBuilder<TenderStatus> builder)
        {
            builder.HasKey(ts => ts.Id);
            builder.Property(ts => ts.Code).IsRequired().HasMaxLength(50);
            builder.Property(ts => ts.Name).IsRequired().HasMaxLength(100);
            builder.Property(ts => ts.Description).HasMaxLength(500);
            builder.HasMany(ts => ts.Tenders).WithOne().HasForeignKey("StatusId");
        }
    }
}