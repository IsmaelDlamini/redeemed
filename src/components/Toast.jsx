import React, { useEffect } from "react";

const Toast = ({ id, message, type = "info", onClose, duration = 3000 }) => {
  useEffect(() => {
    if (!duration) return;
    const t = setTimeout(() => {
      onClose && onClose(id);
    }, duration);
    return () => clearTimeout(t);
  }, [id, duration, onClose]);

  const bg =
    type === "success"
      ? "bg-green-50 border-green-200 text-green-900"
      : type === "error"
      ? "bg-red-50 border-red-200 text-red-900"
      : "bg-white border-neutral-200 text-neutral-900";

  return (
    <div
      className={`max-w-sm w-full ${bg} border rounded-lg shadow-md px-4 py-3 flex items-start gap-3`}
      role="status"
      aria-live="polite"
    >
      <div className="flex-shrink-0 mt-0.5">
        {type === "success" ? (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M20 6L9 17l-5-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : type === "error" ? (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M18 6L6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <div className="flex-1 text-sm leading-snug">{message}</div>
      <button
        aria-label="Close"
        onClick={() => onClose && onClose(id)}
        className="text-neutral-500 hover:text-neutral-700"
      >
        ×
      </button>
    </div>
  );
};

export default Toast;
