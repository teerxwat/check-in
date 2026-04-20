import { useEffect } from "react";
import "../style/ConfigModalLight.css";

export default function ConfigModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="cml-overlay" onMouseDown={onClose} role="dialog" aria-modal="true">
      <div className="cml-card" onMouseDown={(e) => e.stopPropagation()}>
        <div className="cml-head">
          <div className="cml-title">Config</div>
          <button className="cml-x" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="cml-body">
          <div className="cml-row">
            <label>Auto refresh</label>
            <select defaultValue="3">
              <option value="1">1s</option>
              <option value="3">3s</option>
              <option value="5">5s</option>
              <option value="10">10s</option>
            </select>
          </div>

          <div className="cml-row">
            <label>Theme</label>
            <select defaultValue="light">
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>

          <div className="cml-hint">
            * UI ตามธีมใหม่แล้ว (ยังไม่ผูก logic save) — ถ้าต้องการให้ Save มีผลจริง บอกได้เลย
          </div>
        </div>

        <div className="cml-actions">
          <button className="cml-btn cml-primary" onClick={onClose}>Save</button>
          <button className="cml-btn cml-ghost" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
