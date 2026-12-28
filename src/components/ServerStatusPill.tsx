import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, X } from "lucide-react";
import type { BackendStatus } from "../services/healthService";

type ServerStatusPillProps = {
  status: BackendStatus;
  onRetry: () => void;
};

export function ServerStatusPill({ status, onRetry }: ServerStatusPillProps) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(false);
  }, [status]);

  const visible = status !== "connected" && !dismissed;
  const isFailed = status === "failed";
  const label =
    status === "connecting"
      ? "Connecting to server..."
      : status === "waking"
        ? "Server is starting..."
        : "Unable to connect. Please try again.";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          className={`server-status-pill${isFailed ? " is-failed" : ""}`}
          initial={{ opacity: 0, y: 12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {isFailed ? (
            <AlertCircle size={14} className="server-status-icon" aria-hidden="true" />
          ) : (
            <span className="server-status-spinner" aria-hidden="true" />
          )}
          <span className="server-status-text">{label}</span>
          {isFailed && (
            <>
              <button
                type="button"
                className="server-status-retry"
                onClick={onRetry}
              >
                Retry
              </button>
              <button
                type="button"
                className="server-status-close"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss"
                title="Dismiss"
              >
                <X size={13} aria-hidden="true" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
