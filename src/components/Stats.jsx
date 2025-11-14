import React from "react";

const stats = [
  { label: "Core Development Team", value: "200+" },
  { label: "Engineering & Ops", value: "2500+" },
  { label: "Customer Retention Rate", value: "87%" },
  { label: "Last 5 Year CAGR", value: "33%" },
];

export default function Stats(){
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {stats.map((s, i) => (
        <div key={i} className="p-6 bg-white rounded shadow text-center">
          <div className="text-3xl font-bold">{s.value}</div>
          <div className="mt-2 text-sm text-slate-600">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
