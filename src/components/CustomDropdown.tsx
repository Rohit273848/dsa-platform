import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Search, X } from "lucide-react";

export type DropdownOption = {
  value: string;
  label: string;
  meta?: string;
  disabled?: boolean;
};

export type CustomDropdownProps = {
  id?: string;
  label: string;
  prefix?: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  defaultValue?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  align?: "left" | "right";
  fullWidth?: boolean;
  disabled?: boolean;
  minMenuWidth?: number;
};

export function CustomDropdown({
  id,
  label,
  prefix,
  value,
  options,
  onChange,
  defaultValue,
  searchable,
  searchPlaceholder = "Search...",
  align = "left",
  fullWidth = false,
  disabled = false,
  minMenuWidth = 228,
}: CustomDropdownProps) {
  const generatedId = useId();
  const listboxId = `${generatedId}-listbox`;
  const triggerId = id || `${generatedId}-trigger`;

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const showSearch = searchable ?? options.length > 10;

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );

  const isFiltered = defaultValue !== undefined && value !== defaultValue;

  const filteredOptions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.meta && opt.meta.toLowerCase().includes(q))
    );
  }, [options, search]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  // Reset search & initial highlight when opening/closing
  useEffect(() => {
    if (open) {
      setSearch("");
      const selectedIdx = options.findIndex((o) => o.value === value && !o.disabled);
      const firstEnabled = options.findIndex((o) => !o.disabled);
      setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : firstEnabled);
      if (showSearch) {
        requestAnimationFrame(() => searchRef.current?.focus());
      }
    } else {
      setSearch("");
      setHighlightedIndex(-1);
    }
  }, [open, options, value, showSearch]);

  // Keep highlighted item in view during keyboard navigation
  useEffect(() => {
    if (!open || highlightedIndex < 0) return;
    optionRefs.current[highlightedIndex]?.scrollIntoView({
      block: "nearest",
    });
  }, [open, highlightedIndex]);

  // Reset highlight to first matching item when search query changes
  useEffect(() => {
    if (!open) return;
    if (search.trim()) {
      const firstEnabled = filteredOptions.findIndex((o) => !o.disabled);
      setHighlightedIndex(firstEnabled);
    }
  }, [search, filteredOptions, open]);

  const moveHighlight = (step: 1 | -1) => {
    if (filteredOptions.length === 0) return;
    let idx = highlightedIndex;
    for (let i = 0; i < filteredOptions.length; i++) {
      idx = (idx + step + filteredOptions.length) % filteredOptions.length;
      if (!filteredOptions[idx].disabled) {
        setHighlightedIndex(idx);
        return;
      }
    }
  };

  const selectOption = (opt: DropdownOption) => {
    if (opt.disabled) return;
    onChange(opt.value);
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
      requestAnimationFrame(() => triggerRef.current?.focus());
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      moveHighlight(1);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      moveHighlight(-1);
      return;
    }

    if (e.key === "Home") {
      e.preventDefault();
      const first = filteredOptions.findIndex((o) => !o.disabled);
      if (first >= 0) setHighlightedIndex(first);
      return;
    }

    if (e.key === "End") {
      e.preventDefault();
      for (let i = filteredOptions.length - 1; i >= 0; i--) {
        if (!filteredOptions[i].disabled) {
          setHighlightedIndex(i);
          break;
        }
      }
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      const opt = filteredOptions[highlightedIndex];
      if (opt && !opt.disabled) selectOption(opt);
      return;
    }

    if (e.key === "Tab") {
      setOpen(false);
    }
  };

  const displayLabel = selectedOption ? selectedOption.label : label;

  return (
    <div
      ref={rootRef}
      className={`cd-root${fullWidth ? " is-full" : ""}${open ? " is-open" : ""}`}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        disabled={disabled}
        className={`cd-trigger${isFiltered ? " is-filtered" : ""}${open ? " is-open" : ""}`}
        onClick={() => !disabled && setOpen((prev) => !prev)}
      >
        <span className="cd-trigger-text">
          {prefix && <span className="cd-prefix">{prefix}</span>}
          <span className="cd-value">{displayLabel}</span>
        </span>
        <ChevronDown
          size={15}
          strokeWidth={2}
          className={`cd-chevron${open ? " rotated" : ""}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={listboxId}
            role="listbox"
            aria-label={label}
            className={`cd-menu${align === "right" ? " align-right" : ""}${fullWidth ? " is-inline-sheet" : ""}`}
            style={fullWidth ? undefined : { minWidth: minMenuWidth }}
            initial={fullWidth ? { opacity: 0, height: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            animate={fullWidth ? { opacity: 1, height: "auto" } : { opacity: 1, y: 0, scale: 1 }}
            exit={fullWidth ? { opacity: 0, height: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {showSearch && (
              <div className="cd-search-wrap">
                <Search size={14} className="cd-search-icon" aria-hidden="true" />
                <input
                  ref={searchRef}
                  type="text"
                  className="cd-search-input"
                  placeholder={searchPlaceholder}
                  aria-label={`Search ${label}`}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <button
                    type="button"
                    className="cd-search-clear"
                    aria-label="Clear search"
                    onClick={() => {
                      setSearch("");
                      searchRef.current?.focus();
                    }}
                  >
                    <X size={11} strokeWidth={2.6} />
                  </button>
                )}
              </div>
            )}

            <div className="cd-list">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt, idx) => {
                  const isSelected = opt.value === value;
                  const isHighlighted = idx === highlightedIndex;
                  return (
                    <button
                      key={opt.value}
                      ref={(el) => {
                        optionRefs.current[idx] = el;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={opt.disabled || undefined}
                      disabled={opt.disabled}
                      className={`cd-option${isSelected ? " is-selected" : ""}${isHighlighted ? " is-highlighted" : ""}${opt.disabled ? " is-disabled" : ""}`}
                      onMouseEnter={() => !opt.disabled && setHighlightedIndex(idx)}
                      onClick={() => selectOption(opt)}
                    >
                      <span className="cd-option-label">{opt.label}</span>
                      {opt.meta && <span className="cd-option-meta">{opt.meta}</span>}
                      {isSelected && (
                        <Check size={15} strokeWidth={2.4} className="cd-check" aria-hidden="true" />
                      )}
                    </button>
                  );
                })
              ) : (
                <div className="cd-empty">No matches for &ldquo;{search}&rdquo;</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
