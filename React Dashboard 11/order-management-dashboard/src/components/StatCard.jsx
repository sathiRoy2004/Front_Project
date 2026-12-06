
import React from "react";

export default function StatCard({
  title,
  value,
  icon,
  color,
  growth,
  subtitle,
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div>
          <p>{title}</p>
          <h2>{value}</h2>
        </div>

        <div
          className="stat-icon"
          style={{ backgroundColor: color + "20", color: color }}
        >
          {icon}
        </div>
      </div>

      <div className="stat-bottom">
        <span className="growth">{growth}</span>
        <span>{subtitle}</span>
      </div>
    </div>
  );
}
