using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TenderManagement.Domain.Entities;

namespace TenderManagement.Infrastructure.Persistence.Configurations
{
    public class BidConfiguration : IEntityTypeConfiguration<Bid>
    {
        public void Configure(EntityTypeBuilder<Bid> builder)
        {
            builder.HasKey(b => b.Id);
            builder.Property(b => b.Proposal).HasMaxLength(2000);
            builder.Property(b => b.Currency).HasMaxLength(3);
            builder.HasOne(b => b.Tender).WithMany(t => t.Bids).HasForeignKey(b => b.TenderId);
            builder.HasOne(b => b.Bidder).WithMany().HasForeignKey(b => b.BidderId);
        }
    }
}