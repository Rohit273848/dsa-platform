import { useEffect, useState } from "react";
import { parseApiError } from "../services/api";
import { loginWithGoogle, type AuthUser } from "../services/authService";

type GoogleCodeResponse = {
  code?: string;
  error?: string;
  error_description?: string;
};

type GoogleErrorResponse = {
  type?: string;
  message?: string;
};

type GoogleCodeClient = {
  requestCode: () => void;
};

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: {
          initCodeClient: (config: {
            client_id: string;
            scope: string;
            ux_mode: "popup" | "redirect";
            select_account?: boolean;
            callback: (response: GoogleCodeResponse) => void;
            error_callback?: (error: GoogleErrorResponse) => void;
          }) => GoogleCodeClient;
        };
      };
    };
  }
}

const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID || "").trim();
const GIS_SCRIPT_SRC = "https://accounts.google.com/gsi/client";

function isGisReady(): boolean {
  return Boolean(window.google?.accounts?.oauth2?.initCodeClient);
}

function waitForGoogleScript(timeoutMs = 5000): Promise<void> {
  if (isGisReady()) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${GIS_SCRIPT_SRC}"]`
    );

    const startedAt = Date.now();
    const interval = window.setInterval(() => {
      if (isGisReady()) {
        window.clearInterval(interval);
        resolve();
        return;
      }
      if (Date.now() - startedAt >= timeoutMs) {
        window.clearInterval(interval);
        reject(new Error("Google Sign-In script could not be loaded."));
      }
    }, 100);

    if (!existing) {
      const script = document.createElement("script");
      script.src = GIS_SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onerror = () => {
        window.clearInterval(interval);
        reject(new Error("Google Sign-In script failed to load."));
      };
      document.head.appendChild(script);
    }
  });
}

function GoogleLogo() {
  return (
    <svg
      className="google-auth-icon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

type GoogleAuthButtonProps = {
  disabled?: boolean;
  onLoadingChange?: (loading: boolean) => void;
  onAuthenticated: (user: AuthUser) => Promise<void>;
  onError: (message: string) => void;
};

export function GoogleAuthButton({
  disabled = false,
  onLoadingChange,
  onAuthenticated,
  onError,
}: GoogleAuthButtonProps) {
  const [loading, setLoading] = useState(false);

  const setBusy = (next: boolean) => {
    setLoading(next);
    onLoadingChange?.(next);
  };

  useEffect(() => {
    // Preload GIS script on mount so click can call requestCode() synchronously
    if (GOOGLE_CLIENT_ID && !isGisReady()) {
      waitForGoogleScript().catch(() => {
        // Error will be surfaced if the user clicks the button
      });
    }

    return () => {
      onLoadingChange?.(false);
    };
  }, [onLoadingChange]);

  const handleClick = () => {
    if (disabled || loading) return;

    if (!GOOGLE_CLIENT_ID) {
      onError(
        "Google Sign-In is not configured yet. Set VITE_GOOGLE_CLIENT_ID in the frontend .env file."
      );
      return;
    }

    onError("");

    const oauth2 = window.google?.accounts?.oauth2;
    if (!oauth2?.initCodeClient) {
      // Avoid calling requestCode() after an async wait, which causes browsers to block the popup
      setBusy(true);
      waitForGoogleScript()
        .then(() => {
          onError("Google Sign-In is ready. Please click \"Continue with Google\" again.");
        })
        .catch(() => {
          onError(
            "Could not load Google Sign-In. Please check your connection and try again."
          );
        })
        .finally(() => {
          setBusy(false);
        });
      return;
    }

    setBusy(true);

    try {
      const client = oauth2.initCodeClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: "openid email profile",
        ux_mode: "popup",
        select_account: true,
        callback: async (response) => {
          if (response.error || !response.code) {
            setBusy(false);
            if (response.error && response.error !== "access_denied") {
              onError("Google sign-in could not be completed. Please try again.");
            }
            return;
          }

          try {
            const { user } = await loginWithGoogle({ code: response.code });
            await onAuthenticated(user);
          } catch (err) {
            const info = parseApiError(
              err,
              "Could not verify your Google account right now. Please try again."
            );
            onError(info.message);
          } finally {
            setBusy(false);
          }
        },
        error_callback: (err) => {
          setBusy(false);
          // Closing the popup is a user cancel, not an error worth alerting
          if (err?.type === "popup_closed") return;
          if (err?.type === "popup_failed_to_open") {
            onError("Your browser blocked the Google sign-in popup. Please allow popups and try again.");
            return;
          }
          onError("Google sign-in was cancelled or interrupted. Please try again.");
        },
      });

      // Must run synchronously inside the click handler to preserve browser user activation
      client.requestCode();
    } catch {
      setBusy(false);
      onError(
        "Could not start Google Sign-In. Please try again."
      );
    }
  };

  return (
    <button
      type="button"
      className="google-auth-btn"
      disabled={disabled || loading}
      aria-busy={loading}
      onClick={handleClick}
    >
      {loading ? (
        <span className="auth-spinner" aria-hidden="true" />
      ) : (
        <GoogleLogo />
      )}
      <span>{loading ? "Connecting to Google..." : "Continue with Google"}</span>
    </button>
  );
}
