import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Check, X } from "lucide-react";
import { DifficultyLabel, PlatformLinks, SegmentedControl } from "./ui";
import { formatCategory, type Question, type Status } from "../utils";

type DetailSheetProps = {
  question: Question | null;
  status: Status;
  isBookmarked: boolean;
  onStatusChange: (id: number, status: Status) => void;
  onToggleBookmark: (id: number) => void;
  onClose: () => void;
};

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 820 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMobile;
}

export function DetailSheet({
  question,
  status,
  isBookmarked,
  onStatusChange,
  onToggleBookmark,
  onClose,
}: DetailSheetProps) {
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!question) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [question, onClose]);

  const panelInitial = isMobile ? { y: "100%", opacity: 1 } : { x: 40, opacity: 0 };
  const panelAnimate = isMobile ? { y: 0, opacity: 1 } : { x: 0, opacity: 1 };
  const panelExit = isMobile ? { y: "100%", opacity: 1 } : { x: 40, opacity: 0 };

  return (
    <AnimatePresence>
      {question && (
        <motion.div
          className="sheet-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: "none" }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`Details for ${question.title}`}
            className="sheet-panel"
            initial={panelInitial}
            animate={panelAnimate}
            exit={{ ...panelExit, transition: { duration: 0.14, ease: "easeIn" } }}
            transition={{ type: "spring", stiffness: 450, damping: 42 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-handle" />
            <div className="sheet-top">
              <span className="sheet-id">Question #{question.id}</span>
              <button
                type="button"
                className="icon-action"
                aria-label="Close details"
                onClick={onClose}
              >
                <X size={19} />
              </button>
            </div>

            <h2 className="sheet-title">{question.title}</h2>

            <div className="sheet-tags">
              <DifficultyLabel value={question.difficulty} />
              <span>·</span>
              <span>{formatCategory(question.category)}</span>
              <span>·</span>
              <span>{question.pattern}</span>
            </div>

            <div className="sheet-meta-list">
              <div className="sheet-meta-item">
                <small>Source</small>
                <b>{question.source || "Sheet"}</b>
              </div>
              <div className="sheet-meta-item">
                <small>Priority</small>
                <b>{question.priority || "Standard"}</b>
              </div>
            </div>

            <div className="sheet-section">
              <span className="sheet-section-label">Progress</span>
              <SegmentedControl<Status>
                ariaLabel="Question progress status"
                layoutId="sheet-status-thumb"
                className="sheet-status-seg"
                value={status}
                onChange={(next) => onStatusChange(question.id, next)}
                items={[
                  { id: "Not Started", label: "Todo" },
                  { id: "In Progress", label: "Revisit" },
                  {
                    id: "Done",
                    label: "Done",
                    icon: status === "Done" ? <Check size={13} strokeWidth={2.5} /> : undefined,
                  },
                ]}
              />

              <div className="sheet-actions-row">
                <button
                  type="button"
                  className={`sheet-bookmark-btn${isBookmarked ? " is-saved" : ""}`}
                  onClick={() => onToggleBookmark(question.id)}
                >
                  <Bookmark
                    size={16}
                    fill={isBookmarked ? "currentColor" : "none"}
                  />
                  {isBookmarked ? "Bookmarked" : "Save bookmark"}
                </button>
                <PlatformLinks question={question} size="md" />
              </div>
            </div>

            {question.originalNote && (
              <div className="sheet-section sheet-note">
                <span className="sheet-section-label">Original note</span>
                <p>{question.originalNote}</p>
              </div>
            )}

            <p className="sheet-footnote">
              Preserved from your imported workbook. Progress and bookmarks are saved locally on this device.
            </p>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
