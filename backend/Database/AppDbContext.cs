using AILeaseRiskPredictor.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace AILeaseRiskPredictor.Api.Database;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Customer> Customers => Set<Customer>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Customer>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Salary).HasColumnType("numeric(18,2)");
            entity.Property(e => e.LeaseAmount).HasColumnType("numeric(18,2)");
            entity.Property(e => e.MonthlyInstallment).HasColumnType("numeric(18,2)");
            entity.Property(e => e.ExistingLiabilities).HasColumnType("numeric(18,2)");
            entity.Property(e => e.RiskPercentage).HasColumnType("numeric(5,2)");
            entity.Property(e => e.AIExplanation).HasColumnType("text");
            entity.HasIndex(e => e.Nic);
            entity.HasIndex(e => e.RiskLevel);
        });
    }
}
