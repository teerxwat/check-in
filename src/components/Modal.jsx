import { useEffect } from "react";
import "../style/modal.css";

/**
 * 🎭 ENHANCED MODAL COMPONENT
 * Modern luxury design with smooth animations
 */

export default function Modal({
  open,
  title,
  children,
  onClose,
  busy,
  footer,
}) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && open && !busy) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener("keydown", handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [open, onClose, busy]);

  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      onClick={() => !busy && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header with gradient top bar */}
        <div className="modal-header">
          <h3 id="modal-title" className="modal-title">
            {title}
          </h3>
          <button
            className="modal-close"
            onClick={onClose}
            disabled={busy}
            aria-label="Close modal"
            type="button"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">{children}</div>

        {/* Footer (if provided) */}
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

// ====================================
// USAGE EXAMPLES
// ====================================

/*
// Example 1: Form Modal
<Modal
  open={modal.open}
  title="Create New Room"
  onClose={closeModal}
  busy={busy}
>
  <form className="md-form" onSubmit={handleSubmit}>
    <div className="md-grid">
      <div className="md-field">
        <label>Room Number</label>
        <input 
          type="text" 
          placeholder="Enter room number..."
          required
        />
      </div>
      
      <div className="md-field">
        <label>Floor</label>
        <input 
          type="number" 
          placeholder="1"
          required
        />
      </div>
      
      <div className="md-field md-span">
        <label>Notes</label>
        <textarea 
          placeholder="Additional notes..."
          rows="3"
        />
      </div>
    </div>
    
    <button className="md-btn primary" type="submit" disabled={busy}>
      {busy && <span className="md-spin" />}
      Create Room
    </button>
  </form>
</Modal>

// Example 2: Confirmation Modal
<Modal
  open={confirmModal.open}
  title="Confirm Delete"
  onClose={closeConfirmModal}
  busy={busy}
  footer={
    <div className="md-confirm">
      <button 
        className="md-btn" 
        onClick={closeConfirmModal}
        disabled={busy}
      >
        Cancel
      </button>
      <button 
        className="md-btn danger" 
        onClick={handleDelete}
        disabled={busy}
      >
        {busy && <span className="md-spin" />}
        Delete
      </button>
    </div>
  }
>
  <div className="md-text">
    Are you sure you want to delete <b>Room #101</b>?
    <div className="md-subtext">
      This action cannot be undone.
    </div>
  </div>
</Modal>

// Example 3: Info Modal
<Modal
  open={infoModal.open}
  title="Room Details"
  onClose={closeInfoModal}
>
  <div className="md-text">
    <h4>Room Information</h4>
    <p><b>Room No:</b> 101</p>
    <p><b>Floor:</b> 1</p>
    <p><b>Type:</b> Deluxe Suite</p>
    <p><b>Status:</b> Available</p>
  </div>
</Modal>
*/
