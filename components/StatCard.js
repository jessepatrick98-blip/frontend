
export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color = "green",
  trend
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className="stat-icon">
          {Icon && <Icon size={20} />}
        </div>

        {trend && (
          <span style={{ color: "#087f5b", fontSize: "12px" }}>
            {trend}
          </span>
        )}
      </div>

      <h2>{value}</h2>

      <p>{title}</p>

      {description && (
        <small style={{
          display: "block",
          color: "#87928d",
          marginTop: "8px",
          fontSize: "11px"
        }}>
          {description}
        </small>
      )}
    </div>
  );
}
