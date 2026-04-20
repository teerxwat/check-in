import { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import "../style/BookingLineChartLight.css";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function normalizeAndFill7Days(raw) {
  const map = new Map();

  if (Array.isArray(raw)) {
    for (const r of raw) {
      const day = r?.day ?? r?.date ?? r?.label;
      if (!day) continue;

      const checkedIn =
        Number(r.checked_in ?? r.check_in ?? r.checkedIn ?? r.in ?? 0) ||
        Number(r.bookings ?? r.total ?? 0) ||
        0;

      const notCheckedIn = Number(
        r.not_checked_in ?? r.not_check_in ?? r.notCheckedIn ?? r.out ?? 0
      );

      map.set(String(day), {
        day: String(day),
        checked_in: Number.isFinite(checkedIn) ? checkedIn : 0,
        not_checked_in: Number.isFinite(notCheckedIn) ? notCheckedIn : 0,
      });
    }
  }

  return DAYS.map((d) => map.get(d) ?? { day: d, checked_in: 0, not_checked_in: 0 });
}

export default function BookingLineChart() {
  const [raw, setRaw] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let intervalId;
    let inflight = false;

    const fetchSummary = async () => {
      if (inflight) return;
      inflight = true;
      try {
        const res = await fetch("http://163.44.196.172:8882/api/getSummary/");
        if (!res.ok) throw new Error("Fetch error");
        const data = await res.json();
        setRaw(data);
        setError("");
      } catch (e) {
        setError(e?.message || "Fetch error");
      } finally {
        inflight = false;
      }
    };

    fetchSummary();
    intervalId = setInterval(fetchSummary, 3000);
    return () => clearInterval(intervalId);
  }, []);

  const summaryData = useMemo(() => normalizeAndFill7Days(raw), [raw]);

  const yMax = useMemo(() => {
    const max = summaryData.reduce(
      (m, r) => Math.max(m, Number(r.checked_in || 0), Number(r.not_checked_in || 0)),
      0
    );
    return Math.max(2, Math.ceil(max * 1.2));
  }, [summaryData]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || payload.length === 0) return null;

    const a = payload.find((p) => p.dataKey === "checked_in")?.value ?? 0;
    const b = payload.find((p) => p.dataKey === "not_checked_in")?.value ?? 0;

    return (
      <div className="lt-tip">
        <div className="lt-tip-title">{label}</div>
        <div className="lt-tip-row"><span className="lt-dot lt-dot-a" /> checked_in: <b>{a}</b></div>
        <div className="lt-tip-row"><span className="lt-dot lt-dot-b" /> not_checked_in: <b>{b}</b></div>
      </div>
    );
  };

  return (
    <div className="lt-wrap">
      {error ? <div className="lt-error">⚠ {error}</div> : null}

      <div className="lt-chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={summaryData} margin={{ top: 14, right: 16, left: 0, bottom: 6 }}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="rgba(148,163,184,0.35)" />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 12, fill: "#64748b", fontWeight: 600 }}
              axisLine={{ stroke: "rgba(148,163,184,0.5)", strokeWidth: 2 }}
              tickLine={false}
              dy={8}
            />
            <YAxis
              domain={[0, yMax]}
              tick={{ fontSize: 12, fill: "#64748b", fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
              dx={-6}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />

            <Line type="monotone" dataKey="checked_in" stroke="#7C3AED" strokeWidth={3} dot={false} isAnimationActive={false} />
            <Line type="monotone" dataKey="not_checked_in" stroke="#38BDF8" strokeWidth={3} dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
