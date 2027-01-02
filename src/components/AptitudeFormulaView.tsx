import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Minus, Plus } from "lucide-react";
import type { FormulaSheet } from "../data/aptitude";
import { MathExpr } from "./MathExpr";

type Props = {
  sheet: FormulaSheet;
  sectionLabel: string;
  onBack: () => void;
};

export function AptitudeFormulaView({ sheet, sectionLabel, onBack }: Props) {
  const [closedPhases, setClosedPhases] = useState<Record<string, boolean>>({});

  const togglePhase = (id: string) => {
    setClosedPhases((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="apt-formula-view">
      <button type="button" className="apt-formula-back" onClick={onBack}>
        <ArrowLeft size={15} strokeWidth={2} />
        <span>Back to {sectionLabel}</span>
      </button>

      <header className="apt-formula-header">
        <h2>{sheet.topic}</h2>
        {sheet.subtitle && <p className="apt-formula-subtitle">{sheet.subtitle}</p>}
      </header>

      {sheet.phases && sheet.phases.length > 0 && (
        <section className="apt-roadmap" aria-label="Study roadmap">
          <div className="apt-roadmap-head">
            <h3 className="apt-roadmap-heading">Study Roadmap</h3>
            <span className="apt-roadmap-meta tabular">
              {sheet.phases.length} phases
            </span>
          </div>

          <div className="apt-roadmap-list">
            {sheet.phases.map((phase) => {
              const isOpen = !closedPhases[phase.id];
              const panelId = `apt-phase-panel-${phase.id}`;

              return (
                <div
                  key={phase.id}
                  className={`apt-roadmap-phase${isOpen ? " is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="apt-roadmap-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => togglePhase(phase.id)}
                  >
                    <span className="apt-roadmap-title-row">
                      <span className="apt-roadmap-title">{phase.title}</span>
                      {phase.badge && (
                        <span className="apt-roadmap-badge">{phase.badge}</span>
                      )}
                    </span>

                    <span
                      className="apt-roadmap-toggle"
                      aria-hidden="true"
                      title={isOpen ? "Close phase" : "Open phase"}
                    >
                      {isOpen ? (
                        <Minus size={14} strokeWidth={2} />
                      ) : (
                        <Plus size={14} strokeWidth={2} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: "hidden" }}
                      >
                        <ul className="apt-roadmap-items">
                          {phase.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="apt-formula-sections">
        {sheet.sections.map((section) => (
          <section key={section.title} className="apt-formula-section">
            <h3 className="apt-formula-section-title">{section.title}</h3>
            {section.description && (
              <p className="apt-formula-desc">{section.description}</p>
            )}

            {section.formulas && section.formulas.length > 0 && (
              <div className="apt-formula-list">
                {section.formulas.map((item, idx) => (
                  <div key={idx} className="apt-formula-item">
                    {item.label && (
                      <div className="apt-formula-label">{item.label}</div>
                    )}
                    <div className="apt-formula-expr">
                      <MathExpr value={item.formula} />
                    </div>
                    {item.note && <div className="apt-formula-item-note">{item.note}</div>}
                  </div>
                ))}
              </div>
            )}

            {section.table && (
              <div className="apt-formula-table-wrap">
                <table className="apt-formula-table">
                  <thead>
                    <tr>
                      {section.table.headers.map((header) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="apt-formula-bullets">
                {section.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            )}

            {section.note && <p className="apt-formula-note">{section.note}</p>}
          </section>
        ))}
      </div>

      {sheet.tip && <p className="apt-formula-tip">{sheet.tip}</p>}
    </div>
  );
}
