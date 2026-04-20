import "../style/StatCard.css";

const ICONS = {
  check: "✅",
  x: "⛔",
  sum: "∑",
  room: "🏨",
};

export default function StatCard({ label, value, icon = "sum" }) {
  return (
    <div className="sc-card">
      <div className="sc-ico">{ICONS[icon] ?? "•"}</div>
      <div className="sc-meta">
        <div className="sc-label">{label}</div>
        <div className="sc-value">{value}</div>
      </div>
    </div>
  );
}
