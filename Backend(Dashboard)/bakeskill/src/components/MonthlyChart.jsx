import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function MonthlyChart({ students }) {

  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  const data = months.map((month, index) => {
    const count = students.filter((s) => {
      const d = new Date(s.date || s.createdAt);
      return !isNaN(d) && d.getMonth() === index;
    }).length;

    return {
      month,
      students: count
    };
  });

  // 🔥 AUTO SCALE LOGIC
  const maxStudents = Math.max(...data.map(d => d.students), 0);

  // next multiple of 5
  const roundedMax = Math.ceil(maxStudents / 5) * 5 || 5;

  // ticks: 0,5,10,15...
  const ticks = Array.from(
    { length: roundedMax / 5 + 1 },
    (_, i) => i * 5
  );

  console.log("CHART DATA:", data);

  return (
    <div className="chart-box">
      <div className="chart-header">
        <h3>Student Statistics</h3>
        <span>Month Wise</span>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>

          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis dataKey="month" />

          {/* 🔥 UPDATED Y AXIS */}
          <YAxis
            ticks={ticks}
            domain={[0, roundedMax]}
            allowDecimals={false}
          />

          <Tooltip
            formatter={(value) => `${value} Students`}
            labelFormatter={(label) => `Month: ${label}`}
          />

          <Area
            type="monotone"
            dataKey="students"
            stroke="#ff7a00"
            fill="#ff7a00"
            fillOpacity={0.2}
            strokeWidth={3}
          />

        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MonthlyChart;