import { useCallback, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Eye, EyeOff, LogOut, X } from "lucide-react";
import { parseApiError } from "../services/api";
import {
  loginStudent,
  registerStudent,
  type AuthUser,
} from "../services/authService";
import type { DashboardStats } from "../services/dashboardService";
import { GoogleAuthButton } from "./GoogleAuthButton";
import { SegmentedControl } from "./ui";

type AuthMode = "login" | "register";
type FieldErrors = {
  name?: string;
  email?: string;
  password?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type AuthModalProps = {
  open: boolean;
  user: AuthUser | null;
  dashboard: DashboardStats | null;
  syncError: string | null;
  onClose: () => void;
  onAuthenticated: (user: AuthUser) => Promise<void>;
  onLogout: () => Promise<void>;
};

export function AuthModal({
  open,
  user,
  dashboard,
  syncError,
  onClose,
  onAuthenticated,
  onLogout,
}: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [suggestSwitchToLogin, setSuggestSwitchToLogin] = useState(false);

  const isBusy = submitting || googleLoading;

  const clearErrors = () => {
    setFormError(null);
    setFieldErrors({});
    setSuggestSwitchToLogin(false);
  };

  const handleGoogleError = useCallback((message: string) => {
    setFieldErrors({});
    setSuggestSwitchToLogin(false);
    setFormError(message || null);
  }, []);

  const handleGoogleAuthenticated = useCallback(
    async (authenticatedUser: AuthUser) => {
      setPassword("");
      setAvatarFailed(false);
      setFormError(null);
      setFieldErrors({});
      setSuggestSwitchToLogin(false);
      await onAuthenticated(authenticatedUser);
      onClose();
    },
    [onAuthenticated, onClose]
  );

  const clearFieldError = (field: keyof FieldErrors) => {
    setFieldErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
    if (formError) setFormError(null);
    if (field === "email" && suggestSwitchToLogin) setSuggestSwitchToLogin(false);
  };

  const validateFields = (): FieldErrors => {
    const errors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (mode === "register") {
      if (!trimmedName) {
        errors.name = "Please enter your name.";
      } else if (trimmedName.length < 2) {
        errors.name = "Name must be at least 2 characters.";
      }
    }

    if (!trimmedEmail) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!password) {
      errors.password = "Please enter your password.";
    } else if (mode === "register" && password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    return errors;
  };

  const switchMode = (next: AuthMode) => {
    setMode(next);
    clearErrors();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearErrors();

    const validationErrors = validateFields();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setSubmitting(true);

    try {
      const authenticatedUser =
        mode === "register"
          ? await registerStudent({
              name: name.trim(),
              email: email.trim(),
              password,
            })
          : await loginStudent({
              email: email.trim(),
              password,
            });

      setPassword("");
      setAvatarFailed(false);
      clearErrors();
      await onAuthenticated(authenticatedUser);
      onClose();
    } catch (err) {
      const fallback =
        mode === "register"
          ? "Account creation isn't available right now. Please try again in a moment."
          : "Sign-in isn't available right now. Please try again in a moment.";
      const info = parseApiError(err, fallback);

      if (info.status === 409 && mode === "register") {
        setFieldErrors({ email: info.message });
        setSuggestSwitchToLogin(true);
      } else if (info.status === 401) {
        setFormError(info.message);
      } else if (info.field) {
        setFieldErrors({ [info.field]: info.message });
      } else {
        setFormError(info.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogoutClick = async () => {
    clearErrors();
    setSubmitting(true);
    try {
      await onLogout();
      setAvatarFailed(false);
      onClose();
    } catch (err) {
      setFormError(
        parseApiError(err, "Couldn't sign you out right now. Please try again.").message
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="sheet-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={user ? "Student account" : "Sign in or create account"}
            className="sheet-panel"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 450, damping: 42 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-handle" />
            <div className="sheet-top">
              <span className="sheet-id">Account & Sync</span>
              <button
                type="button"
                className="icon-action"
                aria-label="Close account panel"
                onClick={onClose}
              >
                <X size={19} />
              </button>
            </div>

            {user ? (
              <div className="auth-panel-body">
                <div className="auth-profile-header">
                  {user.profilePicture && !avatarFailed ? (
                    <img
                      src={user.profilePicture}
                      alt={user.name}
                      className="auth-avatar"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarFailed(true)}
                    />
                  ) : (
                    <div className="auth-avatar auth-avatar-fallback" aria-hidden="true">
                      {user.name.trim().charAt(0).toUpperCase() || "S"}
                    </div>
                  )}
                  <div className="auth-profile-meta">
                    <h2 className="sheet-title">{user.name}</h2>
                    <p className="auth-muted">{user.email}</p>
                    {user.authProvider && user.authProvider !== "local" && (
                      <span className="auth-provider-badge">
                        {user.authProvider === "both"
                          ? "Email & Google linked"
                          : "Google account"}
                      </span>
                    )}
                  </div>
                </div>

                {dashboard && (
                  <div className="auth-stats-grid" aria-label="Synced cloud statistics">
                    <div className="auth-stat">
                      <strong className="tabular">{dashboard.totalSolved}</strong>
                      <span>Solved</span>
                    </div>
                    <div className="auth-stat">
                      <strong className="tabular">{dashboard.totalAttempted}</strong>
                      <span>Attempted</span>
                    </div>
                    <div className="auth-stat">
                      <strong className="tabular">{dashboard.totalBookmarks}</strong>
                      <span>Saved</span>
                    </div>
                    <div className="auth-stat">
                      <strong className="tabular">{dashboard.currentStreak}d</strong>
                      <span>Streak</span>
                    </div>
                  </div>
                )}

                {syncError && (
                  <div className="auth-alert" role="alert" aria-live="polite">
                    <AlertCircle size={16} aria-hidden="true" />
                    <span>{syncError}</span>
                  </div>
                )}

                {formError && (
                  <div className="auth-alert" role="alert" aria-live="polite">
                    <AlertCircle size={16} aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                <p className="sheet-footnote" style={{ marginTop: 12 }}>
                  Your progress, bookmarks, and activity are synced to MongoDB. Questions stay loaded locally.
                </p>

                <button
                  type="button"
                  className="auth-secondary-btn"
                  disabled={submitting}
                  onClick={handleLogoutClick}
                >
                  <LogOut size={15} />
                  {submitting ? "Signing out..." : "Sign out"}
                </button>
              </div>
            ) : (
              <div className="auth-panel-body">
                <h2 className="sheet-title">
                  {mode === "login" ? "Sign in" : "Create account"}
                </h2>
                <p className="auth-muted">
                  Sync your progress, bookmarks, and study streak across devices. You can also keep using the app locally without signing in.
                </p>

                <SegmentedControl<AuthMode>
                  ariaLabel="Authentication mode"
                  layoutId="auth-mode-thumb"
                  value={mode}
                  onChange={switchMode}
                  items={[
                    { id: "login", label: "Sign in" },
                    { id: "register", label: "Register" },
                  ]}
                />

                <GoogleAuthButton
                  disabled={submitting}
                  onLoadingChange={setGoogleLoading}
                  onAuthenticated={handleGoogleAuthenticated}
                  onError={handleGoogleError}
                />

                <div className="auth-divider" aria-hidden="true">
                  <span>or</span>
                </div>

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                  {mode === "register" && (
                    <label className="auth-field">
                      <span>Name</span>
                      <input
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={name}
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "auth-name-error" : undefined}
                        className={fieldErrors.name ? "has-error" : undefined}
                        onChange={(e) => {
                          setName(e.target.value);
                          clearFieldError("name");
                        }}
                      />
                      {fieldErrors.name && (
                        <span id="auth-name-error" className="auth-field-error" role="alert">
                          {fieldErrors.name}
                        </span>
                      )}
                    </label>
                  )}

                  <label className="auth-field">
                    <span>Email</span>
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "auth-email-error" : undefined}
                      className={fieldErrors.email ? "has-error" : undefined}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError("email");
                      }}
                    />
                    {fieldErrors.email && (
                      <span id="auth-email-error" className="auth-field-error" role="alert">
                        {fieldErrors.email}{" "}
                        {suggestSwitchToLogin && (
                          <button
                            type="button"
                            className="auth-inline-link"
                            onClick={() => switchMode("login")}
                          >
                            Sign in
                          </button>
                        )}
                      </span>
                    )}
                  </label>

                  <label className="auth-field">
                    <span>Password</span>
                    <div className="auth-password-wrap">
                      <input
                        type={showPassword ? "text" : "password"}
                        autoComplete={
                          mode === "register" ? "new-password" : "current-password"
                        }
                        placeholder={
                          mode === "register"
                            ? "At least 6 characters"
                            : "Enter your password"
                        }
                        value={password}
                        aria-invalid={Boolean(fieldErrors.password)}
                        aria-describedby={
                          fieldErrors.password ? "auth-password-error" : undefined
                        }
                        className={fieldErrors.password ? "has-error" : undefined}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          clearFieldError("password");
                        }}
                      />
                      <button
                        type="button"
                        className="auth-eye-btn"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {fieldErrors.password && (
                      <span
                        id="auth-password-error"
                        className="auth-field-error"
                        role="alert"
                      >
                        {fieldErrors.password}
                      </span>
                    )}
                  </label>

                  {formError && (
                    <div className="auth-alert" role="alert" aria-live="polite">
                      <AlertCircle size={16} aria-hidden="true" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="auth-submit-btn"
                    disabled={isBusy}
                  >
                    {submitting
                      ? mode === "register"
                        ? "Creating account..."
                        : "Signing in..."
                      : mode === "register"
                        ? "Create account"
                        : "Sign in"}
                  </button>
                </form>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
