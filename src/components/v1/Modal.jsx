import { useEffect } from "react";
import "../style/modal.css";

export default function Modal({
  open,
  title,
  children,
  footer,
  onClose,
  busy = false,
}) {
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="md-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !busy) onClose?.();
      }}
    >
      <div className="md-card md-pop">
        <div className="md-head">
          <div className="md-title">{title}</div>

          <button
            className="md-x"
            onClick={onClose}
            disabled={busy}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="md-body">{children}</div>

        {footer && <div className="md-foot">{footer}</div>}
      </div>
    </div>
  );
}
