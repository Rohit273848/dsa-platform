import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, Star, X } from "lucide-react";
import { CustomDropdown, type DropdownOption } from "./CustomDropdown";
import { formatCategory } from "../utils";

type FilterBarProps = {
  categories: string[];
  patterns: string[];
  category: string;
  onCategoryChange: (value: string) => void;
  pattern: string;
  onPatternChange: (value: string) => void;
  difficulty: string;
  onDifficultyChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  priorityOnly: boolean;
  onPriorityOnlyChange: (value: boolean) => void;
  sort: string;
  onSortChange: (value: string) => void;
  query: string;
  onQueryChange: (value: string) => void;
  onReset: () => void;
  totalFiltered: number;
};

const DIFFICULTY_OPTIONS: DropdownOption[] = [
  { value: "All levels", label: "All levels" },
  { value: "Basic", label: "Basic" },
  { value: "Easy", label: "Easy" },
  { value: "Medium", label: "Medium" },
  { value: "Hard", label: "Hard" },
];

const STATUS_OPTIONS: DropdownOption[] = [
  { value: "All statuses", label: "All statuses" },
  { value: "Not Started", label: "Not Started" },
  { value: "In Progress", label: "In Progress" },
  { value: "Done", label: "Done" },
];

const SORT_OPTIONS: DropdownOption[] = [
  { value: "number", label: "Sheet order" },
  { value: "title", label: "Question title" },
  { value: "difficulty", label: "Difficulty" },
];

export function FilterBar({
  categories,
  patterns,
  category,
  onCategoryChange,
  pattern,
  onPatternChange,
  difficulty,
  onDifficultyChange,
  statusFilter,
  onStatusFilterChange,
  priorityOnly,
  onPriorityOnlyChange,
  sort,
  onSortChange,
  query,
  onQueryChange,
  onReset,
  totalFiltered,
}: FilterBarProps) {
  const [sheetOpen, setSheetOpen] = useState(false);

  const topicOptions = useMemo<DropdownOption[]>(
    () => [
      { value: "All topics", label: "All topics" },
      ...categories.map((c) => ({ value: c, label: formatCategory(c) })),
    ],
    [categories]
  );

  const patternOptions = useMemo<DropdownOption[]>(
    () => [
      { value: "All patterns", label: "All patterns" },
      ...patterns.map((p) => ({ value: p, label: p })),
    ],
    [patterns]
  );

  const activeFilterCount = [
    category !== "All topics",
    pattern !== "All patterns",
    difficulty !== "All levels",
    statusFilter !== "All statuses",
    priorityOnly,
  ].filter(Boolean).length;

  const hasAnyFilter = activeFilterCount > 0 || query.trim().length > 0;

  return (
    <>
      {/* Desktop open inline filter bar */}
      <div className="filter-toolbar" aria-label="Filter questions">
        <div className="filter-controls">
          <CustomDropdown
            label="Topic"
            value={category}
            onChange={onCategoryChange}
            options={topicOptions}
            defaultValue="All topics"
            searchable
            searchPlaceholder="Search topics..."
            minMenuWidth={270}
          />
          <CustomDropdown
            label="Pattern"
            value={pattern}
            onChange={onPatternChange}
            options={patternOptions}
            defaultValue="All patterns"
            searchable
            searchPlaceholder="Search patterns..."
            minMenuWidth={268}
          />
          <CustomDropdown
            label="Difficulty"
            value={difficulty}
            onChange={onDifficultyChange}
            options={DIFFICULTY_OPTIONS}
            defaultValue="All levels"
            minMenuWidth={184}
          />
          <CustomDropdown
            label="Status"
            value={statusFilter}
            onChange={onStatusFilterChange}
            options={STATUS_OPTIONS}
            defaultValue="All statuses"
            minMenuWidth={192}
          />
          <button
            type="button"
            className={`toggle-chip${priorityOnly ? " active" : ""}`}
            aria-pressed={priorityOnly}
            onClick={() => onPriorityOnlyChange(!priorityOnly)}
          >
            <Star size={13} fill={priorityOnly ? "currentColor" : "none"} />
            Must Do
          </button>
        </div>

        <div className="filter-right">
          {hasAnyFilter && (
            <button type="button" className="subtle-link" onClick={onReset}>
              Reset
            </button>
          )}
          <CustomDropdown
            label="Sort questions"
            prefix="Sort:"
            value={sort}
            onChange={onSortChange}
            options={SORT_OPTIONS}
            align="right"
            minMenuWidth={200}
          />
        </div>
      </div>

      {/* Native Mobile Search + Quick Chips + Expandable Bottom Sheet */}
      <div className="mobile-filter-bar">
        <div className="mobile-filter-top">
          <div className="search-pill">
            <Search size={15} />
            <input
              placeholder="Search questions..."
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                aria-label="Clear search"
                onClick={() => onQueryChange("")}
              >
                <X size={11} strokeWidth={2.5} />
              </button>
            )}
          </div>

          <button
            type="button"
            className={`mobile-filter-btn${activeFilterCount > 0 ? " has-filters" : ""}`}
            onClick={() => setSheetOpen(true)}
            aria-label="Open filters"
          >
            <SlidersHorizontal size={15} />
            <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
          </button>
        </div>

        <div className="mobile-chips" role="group" aria-label="Quick filters">
          <button
            type="button"
            className={`mobile-chip${!hasAnyFilter ? " active" : ""}`}
            onClick={onReset}
          >
            All
          </button>
          <button
            type="button"
            className={`mobile-chip${priorityOnly ? " active" : ""}`}
            onClick={() => onPriorityOnlyChange(!priorityOnly)}
          >
            Must Do
          </button>
          {(["Easy", "Medium", "Hard"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              className={`mobile-chip${difficulty === lvl ? " active" : ""}`}
              onClick={() => onDifficultyChange(difficulty === lvl ? "All levels" : lvl)}
            >
              {lvl}
            </button>
          ))}
          <button
            type="button"
            className={`mobile-chip${statusFilter === "Not Started" ? " active" : ""}`}
            onClick={() =>
              onStatusFilterChange(statusFilter === "Not Started" ? "All statuses" : "Not Started")
            }
          >
            Todo
          </button>
          <button
            type="button"
            className={`mobile-chip${statusFilter === "Done" ? " active" : ""}`}
            onClick={() =>
              onStatusFilterChange(statusFilter === "Done" ? "All statuses" : "Done")
            }
          >
            Done
          </button>
        </div>
      </div>

      {/* Results summary line */}
      <div className="results-meta">
        <span>
          <strong className="tabular">{totalFiltered}</strong>{" "}
          {totalFiltered === 1 ? "question" : "questions"}
          {category !== "All topics" && ` in ${formatCategory(category)}`}
          {pattern !== "All patterns" && ` · ${pattern}`}
        </span>
        {hasAnyFilter && (
          <button
            type="button"
            className="link-action"
            style={{ fontSize: 12.5 }}
            onClick={onReset}
          >
            Clear all
          </button>
        )}
      </div>

      {/* Mobile Filter Bottom Sheet — uses same CustomDropdown */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            className="filter-sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSheetOpen(false)}
          >
            <motion.div
              className="filter-sheet-panel"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 420, damping: 38 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sheet-handle" />
              <div className="filter-sheet-header">
                <h3>Filters</h3>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  {hasAnyFilter && (
                    <button type="button" className="link-action" onClick={onReset}>
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    className="icon-action"
                    aria-label="Close filters"
                    onClick={() => setSheetOpen(false)}
                  >
                    <X size={19} />
                  </button>
                </div>
              </div>

              <div className="filter-sheet-group">
                <label htmlFor="m-topic">Topic</label>
                <CustomDropdown
                  id="m-topic"
                  label="Topic"
                  value={category}
                  onChange={onCategoryChange}
                  options={topicOptions}
                  defaultValue="All topics"
                  searchable
                  searchPlaceholder="Search topics..."
                  fullWidth
                />
              </div>

              <div className="filter-sheet-group">
                <label htmlFor="m-pattern">Pattern</label>
                <CustomDropdown
                  id="m-pattern"
                  label="Pattern"
                  value={pattern}
                  onChange={onPatternChange}
                  options={patternOptions}
                  defaultValue="All patterns"
                  searchable
                  searchPlaceholder="Search patterns..."
                  fullWidth
                />
              </div>

              <div className="filter-sheet-group">
                <label htmlFor="m-diff">Difficulty</label>
                <CustomDropdown
                  id="m-diff"
                  label="Difficulty"
                  value={difficulty}
                  onChange={onDifficultyChange}
                  options={DIFFICULTY_OPTIONS}
                  defaultValue="All levels"
                  fullWidth
                />
              </div>

              <div className="filter-sheet-group">
                <label htmlFor="m-status">Status</label>
                <CustomDropdown
                  id="m-status"
                  label="Status"
                  value={statusFilter}
                  onChange={onStatusFilterChange}
                  options={STATUS_OPTIONS}
                  defaultValue="All statuses"
                  fullWidth
                />
              </div>

              <div className="filter-sheet-group">
                <label htmlFor="m-sort">Sort by</label>
                <CustomDropdown
                  id="m-sort"
                  label="Sort by"
                  value={sort}
                  onChange={onSortChange}
                  options={SORT_OPTIONS}
                  fullWidth
                />
              </div>

              <div className="filter-sheet-group" style={{ borderBottom: 0 }}>
                <button
                  type="button"
                  className="filter-sheet-toggle"
                  role="switch"
                  aria-checked={priorityOnly}
                  onClick={() => onPriorityOnlyChange(!priorityOnly)}
                >
                  <span>Must Do questions only</span>
                  <span className={`ios-switch${priorityOnly ? " on" : ""}`} />
                </button>
              </div>

              <button
                type="button"
                className="filter-sheet-apply"
                onClick={() => setSheetOpen(false)}
              >
                Show {totalFiltered} {totalFiltered === 1 ? "question" : "questions"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
