import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Minus } from "lucide-react";
import { getModuleTopicKeys, SQL_MODULES, type SqlModule } from "../data/sqlModules";
import { readStore } from "../utils";
import { ProgressBar } from "./ui";

const STORAGE_KEY = "sql-module-progress";
const ACCORDION_DURATION_MS = 320;

export function SqlSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [completed, setCompleted] = useState<Record<string, boolean>>(() =>
    readStore(STORAGE_KEY, {})
  );
  const anchorCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    return () => {
      anchorCleanupRef.current?.();
    };
  }, []);

  const anchorElementDuringTransition = useCallback((el: HTMLElement) => {
    anchorCleanupRef.current?.();

    const mobileTopBar = document.querySelector(".mobile-topbar") as HTMLElement | null;
    const minTop =
      mobileTopBar && mobileTopBar.offsetHeight > 0
        ? mobileTopBar.offsetHeight + 12
        : 24;

    const anchorTop = el.getBoundingClientRect().top;
    const targetTop = Math.max(minTop, anchorTop);

    let rafId = 0;
    let active = true;
    const startTime = performance.now();

    const stop = () => {
      if (!active) return;
      active = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      if (anchorCleanupRef.current === stop) {
        anchorCleanupRef.current = null;
      }
    };

    const tick = (now: number) => {
      if (!active) return;
      if (el.isConnected) {
        const delta = el.getBoundingClientRect().top - targetTop;
        if (Math.abs(delta) > 0.5) {
          window.scrollTo({
            top: Math.max(0, window.scrollY + delta),
            behavior: "instant" as ScrollBehavior,
          });
        }
      }
      if (now - startTime < ACCORDION_DURATION_MS) {
        rafId = requestAnimationFrame(tick);
      } else {
        stop();
      }
    };

    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    anchorCleanupRef.current = stop;
    rafId = requestAnimationFrame(tick);
  }, []);

  const moduleStats = useMemo(() => {
    const byId = new Map<string, { done: number; total: number }>();
    let totalDone = 0;
    let totalTopics = 0;

    for (const mod of SQL_MODULES) {
      const keys = getModuleTopicKeys(mod);
      const done = keys.filter((k) => completed[k]).length;
      byId.set(mod.id, { done, total: keys.length });
      totalDone += done;
      totalTopics += keys.length;
    }

    const pct = totalTopics ? Math.round((totalDone / totalTopics) * 100) : 0;
    return { byId, totalDone, totalTopics, pct };
  }, [completed]);

  const coreModules = SQL_MODULES.filter((m) => m.kind === "core");
  const additionalModules = SQL_MODULES.filter((m) => m.kind === "additional");

  const toggleModule = (id: string, triggerEl: HTMLElement) => {
    const isOpening = expandedId !== id;
    if (isOpening) {
      anchorElementDuringTransition(triggerEl);
    }
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const toggleTopic = (key: string) => {
    setCompleted((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleAllInModule = (mod: SqlModule) => {
    const keys = getModuleTopicKeys(mod);
    if (!keys.length) return;
    setCompleted((prev) => {
      const allDone = keys.every((k) => prev[k]);
      const next = { ...prev };
      for (const k of keys) {
        if (allDone) {
          delete next[k];
        } else {
          next[k] = true;
        }
      }
      return next;
    });
  };

  const renderModule = (mod: SqlModule) => {
    const isOpen = expandedId === mod.id;
    const stats = moduleStats.byId.get(mod.id) ?? { done: 0, total: 0 };
    const isComplete = stats.total > 0 && stats.done === stats.total;
    const isPartial = stats.done > 0 && stats.done < stats.total;
    const panelId = `sql-panel-${mod.id}`;
    const triggerId = `sql-trigger-${mod.id}`;

    return (
      <div
        key={mod.id}
        className={`sql-module-item${isOpen ? " is-open" : ""}${isComplete ? " is-complete" : ""}`}
      >
        <div className="sql-module-head">
          <button
            type="button"
            role="checkbox"
            aria-checked={isComplete ? true : isPartial ? "mixed" : false}
            aria-label={
              isComplete
                ? `Uncheck all topics in ${mod.code}: ${mod.title}`
                : `Check all topics in ${mod.code}: ${mod.title}`
            }
            title={isComplete ? "Uncheck all topics" : "Check all topics"}
            className={`tick-btn sql-module-tick${isComplete ? " is-done" : ""}${isPartial ? " is-partial" : ""}`}
            onClick={() => toggleAllInModule(mod)}
          >
            {isComplete && (
              <motion.span
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "grid", placeItems: "center" }}
              >
                <Check size={13} strokeWidth={3} />
              </motion.span>
            )}
            {isPartial && <Minus size={12} strokeWidth={3} />}
          </button>

          <button
            id={triggerId}
            type="button"
            className="sql-module-trigger"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={(e) => toggleModule(mod.id, e.currentTarget)}
          >
            <span className="sql-module-meta">
              <span className="sql-module-code">{mod.code}</span>
              <span className="sql-module-title">{mod.title}</span>
            </span>

            <span className="sql-module-right">
              <span
                className={`sql-module-count tabular${isComplete ? " is-done" : ""}`}
                aria-label={`${stats.done} of ${stats.total} topics completed`}
              >
                {stats.done}/{stats.total}
              </span>
              <span className="sql-module-chevron" aria-hidden="true">
                <ChevronDown size={17} strokeWidth={2} />
              </span>
            </span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="sql-module-body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: "hidden" }}
            >
              <div className="sql-module-inner">
                {mod.groups ? (
                  <div className="sql-group-list">
                    {mod.groups.map((group) => (
                      <div key={group.id} className="sql-topic-group">
                        <div className="sql-topic-group-label">{group.label}</div>
                        <div
                          className="sql-topic-checklist"
                          role="group"
                          aria-label={group.label}
                        >
                          {group.topics.map((topic, index) => {
                            const key = `${mod.id}:${group.id}:${index}`;
                            const isDone = Boolean(completed[key]);
                            return (
                              <button
                                key={key}
                                type="button"
                                role="checkbox"
                                aria-checked={isDone}
                                className={`sql-topic-row${isDone ? " is-done" : ""}`}
                                onClick={() => toggleTopic(key)}
                              >
                                <span
                                  className={`tick-btn${isDone ? " is-done" : ""}`}
                                  aria-hidden="true"
                                >
                                  {isDone && (
                                    <motion.span
                                      initial={{ scale: 0.5, opacity: 0 }}
                                      animate={{ scale: 1, opacity: 1 }}
                                      transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                                      style={{ display: "grid", placeItems: "center" }}
                                    >
                                      <Check size={13} strokeWidth={3} />
                                    </motion.span>
                                  )}
                                </span>
                                <span className="sql-topic-num tabular">
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="sql-topic-label">{topic}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    className="sql-topic-checklist"
                    role="group"
                    aria-label={`${mod.code} topics`}
                  >
                    {(mod.topics ?? []).map((topic, index) => {
                      const key = `${mod.id}:${index}`;
                      const isDone = Boolean(completed[key]);
                      return (
                        <button
                          key={key}
                          type="button"
                          role="checkbox"
                          aria-checked={isDone}
                          className={`sql-topic-row${isDone ? " is-done" : ""}`}
                          onClick={() => toggleTopic(key)}
                        >
                          <span
                            className={`tick-btn${isDone ? " is-done" : ""}`}
                            aria-hidden="true"
                          >
                            {isDone && (
                              <motion.span
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                                style={{ display: "grid", placeItems: "center" }}
                              >
                                <Check size={13} strokeWidth={3} />
                              </motion.span>
                            )}
                          </span>
                          <span className="sql-topic-num tabular">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="sql-topic-label">{topic}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="sql-page">
      <div className="library-header-row sql-header-row">
        <div className="page-header-copy">
          <h1>SQL</h1>
        </div>

        <div className="sql-overall-progress" aria-label="Overall SQL progress">
          <div className="sql-overall-top">
            <span className="tabular">
              {moduleStats.totalDone} of {moduleStats.totalTopics} topics completed
            </span>
            <strong className="tabular">{moduleStats.pct}%</strong>
          </div>
          <ProgressBar value={moduleStats.pct} variant="thin" />
        </div>
      </div>

      <section className="sql-accordion" aria-label="SQL modules">
        {coreModules.map(renderModule)}
      </section>

      {additionalModules.length > 0 && (
        <section className="sql-additional-section" aria-label="Additional SQL module">
          <div className="sql-section-label">Additional</div>
          <div className="sql-accordion">{additionalModules.map(renderModule)}</div>
        </section>
      )}
    </div>
  );
}
