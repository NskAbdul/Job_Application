import React, { useEffect } from "react";
import { FiX, FiCheckCircle, FiAlertCircle, FiInfo } from "react-icons/fi";

const ToastIcon = ({ type }) => {
  switch (type) {
    case "success":
      return <FiCheckCircle className="toast-icon" />;
    case "warning":
    case "danger":
      return <FiAlertCircle className="toast-icon" />;
    default:
      return <FiInfo className="toast-icon" />;
  }
};

export const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  return (
    <div className={`toast ${toast.type || "info"}`}>
      <ToastIcon type={toast.type} />
      <span className="toast-message">{toast.message}</span>
      <button className="toast-close" onClick={() => onClose(toast.id)}>
        <FiX />
      </button>
    </div>
  );
};

export const ToastContainer = ({ toasts, onClose }) => {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onClose={onClose} />
      ))}
    </div>
  );
};
