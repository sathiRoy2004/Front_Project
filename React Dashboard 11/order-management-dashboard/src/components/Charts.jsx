
import React from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = [
  "#16A36A",
  "#4285F4",
  "#F5A623",
  "#E05252",
];

export function RevenueChart({ data }) {
  return (
    <div className="chart-card">
      <div className="chart-heading">
        <div>
          <h3>Revenue & Sales Trend</h3>
          <p>Daily performance overview</p>
        </div>
        <span className="chart-label">Overview</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E9EDF5"
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              yAxisId="left"
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `₹${value / 1000}k`}
            />

            <YAxis
              yAxisId="right"
              orientation="right"
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              formatter={(value, name) => [
                name === "Revenue"
                  ? `₹${value.toLocaleString("en-IN")}`
                  : value,
                name,
              ]}
            />

            <Legend />

            <Line
              yAxisId="left"
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#7257E8"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 7 }}
            />

            <Line
              yAxisId="right"
              type="monotone"
              dataKey="sales"
              name="Sales"
              stroke="#20B8A5"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function StatusChart({ data }) {
  return (
    <div className="chart-card status-card">
      <div className="chart-heading">
        <div>
          <h3>Order Status</h3>
          <p>Order distribution</p>
        </div>
      </div>

      <div className="pie-container">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={4}
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="status-legend">
        {data.map((item, index) => (
          <div className="legend-item" key={item.name}>
            <span
              className="legend-dot"
              style={{ background: COLORS[index] }}
            />
            <span>{item.name}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
