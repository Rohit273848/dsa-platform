import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { Bookmark, Check } from "lucide-react";
import { type Status, isDirectLink, type Question } from "../utils";

export function ProgressBar({
  value,
  variant = "default",
  donePct,
  inProgressPct,
  ariaLabel,
}: {
  value: number;
  variant?: "default" | "thin" | "hero";
  donePct?: number;
  inProgressPct?: number;
  ariaLabel?: string;
}) {
  const cls =
    variant === "thin"
      ? "progress-bar-track is-thin"
      : variant === "hero"
        ? "progress-bar-track is-hero"
        : "progress-bar-track";

  if (donePct !== undefined && inProgressPct !== undefined) {
    return (
      <div
        className={cls}
        role="progressbar"
        aria-valuenow={Math.round(donePct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel || "Progress"}
      >
        <div
          className="progress-bar-fill is-green"
          style={{
            width: `${Math.min(100, Math.max(0, donePct))}%`,
            borderRadius: inProgressPct > 0 ? "999px 0 0 999px" : "999px",
          }}
        />
        {inProgressPct > 0 && (
          <div
            className="progress-bar-fill is-amber"
            style={{ width: `${Math.min(100 - donePct, inProgressPct)}%` }}
          />
        )}
      </div>
    );
  }

  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      className={cls}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel || "Progress"}
    >
      <div
        className={`progress-bar-fill${clamped >= 100 ? " is-done" : ""}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export function DifficultyLabel({ value }: { value: string }) {
  const key = value.toLowerCase();
  return (
    <span className={`diff-label diff-${key}`}>
      <span className="diff-dot" aria-hidden="true" />
      {value}
    </span>
  );
}

export function CompletionButton({
  status,
  title,
  onToggle,
}: {
  status: Status;
  title: string;
  onToggle: () => void;
}) {
  const isDone = status === "Done";
  const isProgress = status === "In Progress";
  const label = isDone
    ? `Mark "${title}" as incomplete`
    : `Mark "${title}" as completed`;

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={isDone}
      aria-label={label}
      title={isDone ? "Mark as incomplete" : isProgress ? "In progress — click to complete" : "Mark as completed"}
      className={`tick-btn${isDone ? " is-done" : ""}${isProgress ? " is-progress" : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
    >
      {isDone && (
        <motion.span
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "grid", placeItems: "center" }}
        >
          <Check size={13} strokeWidth={3} />
        </motion.span>
      )}
    </button>
  );
}

export function BookmarkButton({
  saved,
  title,
  onToggle,
}: {
  saved: boolean;
  title: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className={`bookmark-action${saved ? " is-saved" : ""}`}
      aria-label={saved ? `Remove bookmark for "${title}"` : `Bookmark "${title}"`}
      aria-pressed={saved}
      title={saved ? "Remove bookmark" : "Bookmark"}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
    >
      <Bookmark size={16} strokeWidth={1.8} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

export function LeetCodeLogo({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

export function GfgLogo({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 0 1-1.104.695 4.51 4.51 0 0 1-3.116-.016 3.79 3.79 0 0 1-2.135-2.078 3.571 3.571 0 0 1-.13-.353h7.418a4.26 4.26 0 0 1-.368 1.008zm-11.99-.654a3.793 3.793 0 0 1-2.134 2.078 4.51 4.51 0 0 1-3.117.016 3.7 3.7 0 0 1-1.104-.695 2.652 2.652 0 0 1-.564-.745 4.221 4.221 0 0 1-.368-1.006H9.59c-.038.12-.08.238-.13.352zm14.501-1.758a3.849 3.849 0 0 0-.082-.475l-9.634-.008a3.932 3.932 0 0 1 1.143-2.348c.363-.35.79-.625 1.26-.809a3.97 3.97 0 0 1 4.484.957l1.521-1.49a5.7 5.7 0 0 0-1.922-1.357 6.283 6.283 0 0 0-2.544-.49 6.35 6.35 0 0 0-2.405.457 6.007 6.007 0 0 0-1.963 1.276 6.142 6.142 0 0 0-1.325 1.94 5.862 5.862 0 0 0-.466 1.864h-.063a5.857 5.857 0 0 0-.467-1.865 6.13 6.13 0 0 0-1.325-1.939A6 6 0 0 0 8.21 6.34a6.698 6.698 0 0 0-4.949.031A5.708 5.708 0 0 0 1.34 7.73l1.52 1.49a4.166 4.166 0 0 1 4.484-.958c.47.184.898.46 1.26.81.368.36.66.792.859 1.268.146.344.242.708.285 1.08l-9.635.008A4.714 4.714 0 0 0 0 12.457a6.493 6.493 0 0 0 .345 2.127 4.927 4.927 0 0 0 1.08 1.783c.528.56 1.17 1 1.88 1.293a6.454 6.454 0 0 0 2.504.457c.824.005 1.64-.15 2.404-.457a5.986 5.986 0 0 0 1.964-1.277 6.116 6.116 0 0 0 1.686-3.076h.273a6.13 6.13 0 0 0 1.686 3.077 5.99 5.99 0 0 0 1.964 1.276 6.345 6.345 0 0 0 2.405.457 6.45 6.45 0 0 0 2.502-.457 5.42 5.42 0 0 0 1.882-1.293 4.928 4.928 0 0 0 1.08-1.783A6.52 6.52 0 0 0 24 12.457a4.757 4.757 0 0 0-.039-.554z" />
    </svg>
  );
}

export function PlatformLinks({
  question,
  size = "sm",
}: {
  question: Question;
  size?: "sm" | "md";
}) {
  const lcUrl = question.leetcodeUrl;
  const gfgUrl = question.gfgUrl;
  if (!lcUrl && !gfgUrl) return null;

  const lcDirect = isDirectLink(lcUrl);
  const gfgDirect = isDirectLink(gfgUrl);
  const lcLabel = lcDirect
    ? `Open "${question.title}" on LeetCode`
    : `Search "${question.title}" on LeetCode`;
  const gfgLabel = gfgDirect
    ? `Open "${question.title}" on GeeksforGeeks`
    : `Search "${question.title}" on GeeksforGeeks`;

  const lcIconSize = size === "md" ? 18 : 15;
  const gfgIconSize = size === "md" ? 21 : 18;

  return (
    <div className={`platform-links${size === "md" ? " is-md" : ""}`}>
      {lcUrl && (
        <a
          href={lcUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`platform-link-btn is-leetcode${lcDirect ? " is-direct" : ""}`}
          aria-label={lcLabel}
          title={lcDirect ? "LeetCode" : "Search on LeetCode"}
          onClick={(e) => e.stopPropagation()}
        >
          <LeetCodeLogo size={lcIconSize} />
        </a>
      )}
      {gfgUrl && (
        <a
          href={gfgUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`platform-link-btn is-gfg${gfgDirect ? " is-direct" : ""}`}
          aria-label={gfgLabel}
          title={gfgDirect ? "GeeksforGeeks" : "Search on GeeksforGeeks"}
          onClick={(e) => e.stopPropagation()}
        >
          <GfgLogo size={gfgIconSize} />
        </a>
      )}
    </div>
  );
}

export function SegmentedControl<T extends string>({
  items,
  value,
  onChange,
  layoutId,
  className = "",
  ariaLabel,
}: {
  items: Array<{ id: T; label: string; count?: number; icon?: ReactNode }>;
  value: T;
  onChange: (id: T) => void;
  layoutId: string;
  className?: string;
  ariaLabel: string;
}) {
  return (
    <div className={`segmented ${className}`} role="tablist" aria-label={ariaLabel}>
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={`segmented-item${active ? " active" : ""}`}
            onClick={() => onChange(item.id)}
          >
            {active && (
              <motion.div
                layoutId={layoutId}
                className="segmented-thumb"
                transition={{ type: "spring", stiffness: 520, damping: 42 }}
              />
            )}
            <span>
              {item.icon}
              {item.label}
              {item.count !== undefined && item.count > 0 && (
                <small className="segmented-count">{item.count}</small>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="page-header">
      <div className="page-header-copy">
        {eyebrow && <div className="page-eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action}
    </header>
  );
}
