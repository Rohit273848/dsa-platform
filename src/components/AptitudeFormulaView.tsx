import { ArrowLeft } from "lucide-react";
import type { FormulaSheet } from "../data/aptitude";
import { MathExpr } from "./MathExpr";

type Props = {
  sheet: FormulaSheet;
  sectionLabel: string;
  onBack: () => void;
};

export function AptitudeFormulaView({ sheet, sectionLabel, onBack }: Props) {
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
