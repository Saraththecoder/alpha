import React, { useState, useEffect } from 'react';
import './Toast.css';

// Simple event bus for toasts
export const toast = {
  success: (message) => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message, type: 'success' } })),
  error: (message) => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message, type: 'error' } })),
  info: (message) => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message, type: 'info' } }))
};

const Toast = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleShowToast = (e) => {
      const id = Date.now();
      const newToast = { id, ...e.detail };
      setToasts((prev) => [...prev, newToast]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3000);
    };

    window.addEventListener('show-toast', handleShowToast);
    return () => window.removeEventListener('show-toast', handleShowToast);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {t.message}
        </div>
      ))}
    </div>
  );
};

export default Toast;
