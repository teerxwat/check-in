import "../style/toast.css";

export default function Toast({ items = [], onRemove }) {
  return (
    <div className="ts-wrap" aria-live="polite" aria-atomic="true">
      {items.map((t) => (
        <div key={t.id} className={`ts-item ${t.type || "info"} ts-in`}>
          <div className="ts-msg">
            <div className="ts-title">{t.title}</div>
            {t.detail && <div className="ts-detail">{t.detail}</div>}
          </div>

          <button className="ts-x" onClick={() => onRemove?.(t.id)}>
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
