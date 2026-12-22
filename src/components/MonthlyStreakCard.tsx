import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";
import {
  toLocalDateKey,
  type ActivityEvent,
} from "../motivation/motivationEngine";

type MonthlyStreakCardProps = {
  activityLog: ActivityEvent[];
  currentStreak: number;
  longestStreak: number;
};

type DayStats = {
  done: number;
  inProgress: number;
  total: number;
};

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

function getMonthLabel(year: number, monthIndex: number): string {
  return new Date(year, monthIndex, 1).toLocaleDateString(undefined, {
    month: "short",
    year: "numeric",
  });
}

function getShortMonth(year: number, monthIndex: number): string {
  return new Date(year, monthIndex, 1).toLocaleDateString(undefined, {
    month: "short",
  });
}

function getIntensityLevel(total: number): 0 | 1 | 2 | 3 {
  if (total <= 0) return 0;
  if (total === 1) return 1;
  if (total <= 3) return 2;
  return 3;
}

export function MonthlyStreakCard({
  activityLog,
  currentStreak,
  longestStreak,
}: MonthlyStreakCardProps) {
  const today = new Date();
  const todayYear = today.getFullYear();
  const todayMonth = today.getMonth();
  const todayKey = toLocalDateKey(today);

  const [viewYear, setViewYear] = useState(todayYear);
  const [viewMonth, setViewMonth] = useState(todayMonth);

  const isCurrentMonth = viewYear === todayYear && viewMonth === todayMonth;

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    const nextYear = next.getFullYear();
    const nextMonth = next.getMonth();
    if (nextYear > todayYear || (nextYear === todayYear && nextMonth > todayMonth)) {
      return;
    }
    setViewYear(nextYear);
    setViewMonth(nextMonth);
  };

  const dailyStats = useMemo(() => {
    const map = new Map<string, DayStats>();
    for (const event of activityLog) {
      if (event.type !== "done" && event.type !== "in_progress") continue;
      const existing = map.get(event.date) || { done: 0, inProgress: 0, total: 0 };
      if (event.type === "done") existing.done += 1;
      if (event.type === "in_progress") existing.inProgress += 1;
      existing.total = existing.done + existing.inProgress;
      map.set(event.date, existing);
    }
    return map;
  }, [activityLog]);

  const { cells, activeDaysInMonth, solvedInMonth } = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const leadingBlanks = (firstOfMonth.getDay() + 6) % 7;

    const list: Array<{
      key: string;
      day: number | null;
      level: 0 | 1 | 2 | 3;
      isToday: boolean;
      isFuture: boolean;
      tooltip: string;
    }> = [];

    for (let i = 0; i < leadingBlanks; i++) {
      list.push({
        key: `blank-${i}`,
        day: null,
        level: 0,
        isToday: false,
        isFuture: false,
        tooltip: "",
      });
    }

    let activeCount = 0;
    let solvedCount = 0;

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(viewYear, viewMonth, day);
      const dateKey = toLocalDateKey(date);
      const stats = dailyStats.get(dateKey) || { done: 0, inProgress: 0, total: 0 };
      const isFuture = dateKey > todayKey;
      const isToday = dateKey === todayKey;

      if (stats.total > 0) activeCount += 1;
      solvedCount += stats.done;

      const labelDate = date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      const details: string[] = [];
      if (stats.done > 0) details.push(`${stats.done} solved`);
      if (stats.inProgress > 0) details.push(`${stats.inProgress} in progress`);
      const tooltip =
        details.length > 0
          ? `${labelDate} · ${details.join(", ")}`
          : isFuture
            ? labelDate
            : `${labelDate} · No activity recorded`;

      list.push({
        key: dateKey,
        day,
        level: getIntensityLevel(stats.total),
        isToday,
        isFuture,
        tooltip,
      });
    }

    return {
      cells: list,
      activeDaysInMonth: activeCount,
      solvedInMonth: solvedCount,
    };
  }, [viewYear, viewMonth, dailyStats, todayKey]);

  const monthLabel = getMonthLabel(viewYear, viewMonth);
  const shortMonth = getShortMonth(viewYear, viewMonth);
  const hasAnyHistory = dailyStats.size > 0;

  return (
    <section aria-label="Monthly practice streak">
      <div className="streak-header">
        <h2>Streak</h2>
        <div className="month-nav">
          <button
            type="button"
            className="month-nav-btn"
            aria-label="Previous month"
            onClick={() => shiftMonth(-1)}
          >
            <ChevronLeft size={15} />
          </button>
          <span className="month-label">{monthLabel}</span>
          <button
            type="button"
            className="month-nav-btn"
            aria-label="Next month"
            disabled={isCurrentMonth}
            onClick={() => shiftMonth(1)}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      <div className="streak-stats-inline">
        <div className="streak-stat-item">
          <strong className={currentStreak > 0 ? "is-active" : ""}>
            {currentStreak > 0 && <Flame size={15} />}
            {currentStreak}d
          </strong>
          <span>Current</span>
        </div>
        <div className="streak-stat-item">
          <strong>{longestStreak}d</strong>
          <span>Longest</span>
        </div>
        <div className="streak-stat-item">
          <strong>{activeDaysInMonth}d</strong>
          <span>Active in {shortMonth}</span>
        </div>
      </div>

      <div className="calendar-weekdays" aria-hidden="true">
        {WEEKDAYS.map((day, idx) => (
          <span key={`${day}-${idx}`}>{day}</span>
        ))}
      </div>

      <div className="calendar-grid" role="grid" aria-label={monthLabel}>
        {cells.map((cell) =>
          cell.day === null ? (
            <span key={cell.key} className="calendar-cell is-blank" aria-hidden="true" />
          ) : (
            <div
              key={cell.key}
              className={`calendar-cell level-${cell.level}${cell.isToday ? " is-today" : ""}${cell.isFuture ? " is-future" : ""}`}
              title={cell.tooltip}
              aria-label={cell.tooltip}
            >
              {cell.day}
            </div>
          )
        )}
      </div>

      <div className="streak-footer">
        <span>
          {hasAnyHistory
            ? `${solvedInMonth} solved in ${shortMonth}`
            : "Complete a question to start your streak"}
        </span>
        <div className="streak-legend" aria-label="Activity intensity legend">
          <small>Less</small>
          <i className="level-0" />
          <i className="level-1" />
          <i className="level-2" />
          <i className="level-3" />
          <small>More</small>
        </div>
      </div>
    </section>
  );
}
