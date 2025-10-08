import React from "react";
import { AlertCircle, X } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onDismiss }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "start",
        gap: "0.75rem",
        padding: "1rem 1.25rem",
        backgroundColor: "#fef2f2",
        border: "1px solid #fecaca",
        borderRadius: "var(--border-radius-md)",
        color: "var(--color-error)",
        marginBottom: "1rem",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <AlertCircle
        size={20}
        style={{ flexShrink: 0, marginTop: "2px" }}
      />
      <p
        style={{
          flex: 1,
          margin: 0,
          fontSize: "0.95rem",
          lineHeight: "1.5",
        }}
      >
        {message}
      </p>
      {onDismiss && (
        <button
          onClick={onDismiss}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--color-error)",
            opacity: 0.7,
            transition: "opacity var(--transition-fast)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.7")}
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
