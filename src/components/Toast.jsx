import { useEffect } from "react";
import "../style/toast.css";

/**
 * 🔔 ENHANCED TOAST COMPONENT
 * Modern notification system with smooth animations
 */

export default function Toast({ items, onRemove }) {
  return (
    <div className="toast-container">
      {items.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onRemove }) {
  const { id, type, title, detail, duration = 2600 } = toast;

  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onRemove]);

  return (
    <div
      className={`toast ${type}`}
      style={{ "--toast-duration": `${duration}ms` }}
      role="alert"
      aria-live="polite"
    >
      {/* Icon - automatically styled based on type */}
      <div className="toast-icon" aria-hidden="true" />

      {/* Content */}
      <div className="toast-content">
        <div className="toast-title">{title}</div>
        {detail && <div className="toast-detail">{detail}</div>}
      </div>

      {/* Close button */}
      <button
        className="toast-close"
        onClick={() => onRemove(id)}
        aria-label="Close notification"
        type="button"
      >
        ×
      </button>
    </div>
  );
}

// ====================================
// USAGE EXAMPLES
// ====================================

/*
// In your component:
import { useState } from "react";
import Toast from "./components/Toast";

function YourComponent() {
  const [toasts, setToasts] = useState([]);
  
  // Helper function to add toast
  const pushToast = (type, title, detail = "", duration = 2600) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, type, title, detail, duration }]);
  };
  
  // Remove toast
  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };
  
  return (
    <>
      <Toast items={toasts} onRemove={removeToast} />
      
      {/* Your other components *\/}
      
      <button onClick={() => pushToast('success', 'Saved!', 'Your changes have been saved.')}>
        Show Success
      </button>
      
      <button onClick={() => pushToast('error', 'Error!', 'Something went wrong.')}>
        Show Error
      </button>
      
      <button onClick={() => pushToast('warning', 'Warning!', 'Please check your input.')}>
        Show Warning
      </button>
      
      <button onClick={() => pushToast('info', 'Info', 'This is an informational message.')}>
        Show Info
      </button>
    </>
  );
}

// Example Usage in API calls:
const saveData = async () => {
  try {
    pushToast('info', 'Saving...', '', 900);
    
    await fetch('/api/save', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    
    pushToast('success', 'Success!', 'Data saved successfully', 2500);
  } catch (error) {
    pushToast('error', 'Error!', error.message, 5000);
  }
};

// Toast Types:
// - 'success' (green) - ✓ checkmark icon
// - 'error' (red) - ✕ cross icon
// - 'warning' (amber) - ! exclamation icon
// - 'info' (indigo) - i information icon

// Features:
// 1. Auto-dismiss with configurable duration
// 2. Progress bar animation
// 3. Icon pop animation
// 4. Slide-in from right
// 5. Manual close button
// 6. Stacked notifications
// 7. Responsive design
*/
