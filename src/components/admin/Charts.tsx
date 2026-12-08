"use client";

import {
  ResponsiveContainer, AreaChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell,
} from "recharts";

// Validated pair (light surface): teal #0f9488 · gold #a8761f — CVD ΔE 12.8, contrast ≥ 3:1
const TEAL = "#0f9488";
const GOLD = "#a8761f";
const GRID = "#e6f2f1";
const AXIS = { fontSize: 12, fill: "#6f8786" };

const tooltipStyle = {
  contentStyle: { borderRadius: 14, border: "1px solid #d8f4f1", boxShadow: "0 10px 30px -12px rgba(29,71,70,.25)", fontSize: 13 },
  labelStyle: { color: "#1c3837", fontWeight: 600, marginBottom: 4 },
};

export function TrendChart({
  data,
  primaryKey,
  primaryName,
  secondaryKey,
  secondaryName,
}: {
  data: Record<string, string | number>[];
  primaryKey: string;
  primaryName: string;
  secondaryKey?: string;
  secondaryName?: string;
}) {
  return (
    <div>
      {secondaryKey && (
        <ul className="mb-3 flex gap-5 text-xs text-ink-soft" aria-label="Legend">
          <li className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: TEAL }} />{primaryName}</li>
          <li className="flex items-center gap-2"><span className="h-0.5 w-4" style={{ background: GOLD }} />{secondaryName}</li>
        </ul>
      )}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="fillTeal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={TEAL} stopOpacity={0.28} />
                <stop offset="100%" stopColor={TEAL} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="label" tick={AXIS} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={24} />
            <YAxis tick={AXIS} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip {...tooltipStyle} cursor={{ stroke: "#82d7cf", strokeWidth: 1 }} />
            <Area type="monotone" dataKey={primaryKey} name={primaryName} stroke={TEAL} strokeWidth={2} fill="url(#fillTeal)" activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }} />
            {secondaryKey && <Line type="monotone" dataKey={secondaryKey} name={secondaryName} stroke={GOLD} strokeWidth={2} dot={false} activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }} />}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function HBarChart({ data, name = "Leads" }: { data: { name: string; value: number }[]; name?: string }) {
  if (!data.length) return <p className="py-10 text-center text-sm text-ink-muted">No data yet</p>;
  return (
    <div style={{ height: Math.max(160, data.length * 40) }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 28, left: 0, bottom: 0 }} barCategoryGap={6}>
          <XAxis type="number" hide allowDecimals={false} />
          <YAxis type="category" dataKey="name" width={150} tick={{ ...AXIS, fill: "#4a6463" }} tickLine={false} axisLine={false} />
          <Tooltip {...tooltipStyle} cursor={{ fill: "#effbfa" }} />
          <Bar dataKey="value" name={name} radius={[0, 4, 4, 0]} label={{ position: "right", fontSize: 12, fill: "#1c3837" }}>
            {data.map((d) => <Cell key={d.name} fill={TEAL} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
