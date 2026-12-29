import { motion, type MotionStyle } from "framer-motion";
import { ArrowRight, Check, type LucideIcon } from "lucide-react";
import {
  getTopicConfig,
  getTopicDisplayTitle,
  type TopicPalette,
  type TopicVariant,
} from "../data/topicConfig";

export type EditorialCardProps = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  variant: TopicVariant;
  palette: TopicPalette;
  total: number;
  solved: number;
  index?: number;
  unitLabel?: string;
  exploreLabel?: string;
  continueLabel?: string;
  completedLabel?: string;
  onClick: () => void;
};

export function EditorialCard({
  number,
  eyebrow,
  title,
  description,
  icon: Icon,
  variant,
  palette,
  total,
  solved,
  index = 0,
  unitLabel = "solved",
  exploreLabel = "Explore Topic",
  continueLabel = "Continue Path",
  completedLabel = "Completed",
  onClick,
}: EditorialCardProps) {
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
  const isComplete = total > 0 && solved === total;

  const ctaLabel = isComplete
    ? completedLabel
    : solved > 0
      ? continueLabel
      : exploreLabel;

  const cardStyle = {
    "--tc-bg": palette.bg,
    "--tc-title": palette.title,
    "--tc-label": palette.label,
    "--tc-desc": palette.desc,
    "--tc-icon-bg": palette.iconBg,
    "--tc-icon-color": palette.iconColor,
    "--tc-track": palette.trackBg,
    "--tc-fill": palette.fillColor,
    "--tc-pill-bg": palette.pillBg,
    "--tc-pill-text": palette.pillText,
    "--tc-border": palette.border,
    "--tc-shadow": palette.hoverShadow,
  } as MotionStyle;

  return (
    <motion.button
      type="button"
      className={`editorial-topic-card variant-${variant}${isComplete ? " is-complete" : ""}`}
      style={cardStyle}
      onClick={onClick}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.34,
        delay: Math.min(index * 0.025, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileTap={{ scale: 0.985 }}
      aria-label={`${title}: ${solved} of ${total} completed (${pct}%)`}
    >
      {/* Top row: subtle label + number & minimal circular icon */}
      <div className="etc-top">
        <span className="etc-eyebrow">
          {eyebrow}
          <span className="etc-num"> · {number}</span>
        </span>
        <span className="etc-icon" aria-hidden="true">
          <Icon size={17} strokeWidth={1.9} />
        </span>
      </div>

      {/* Main focal section: large serif title + concise description */}
      <div className="etc-body">
        <h3 className="etc-title">{title}</h3>
        <p className="etc-desc">{description}</p>
      </div>

      {/* Bottom section: live progress + percentage + tactile editorial pill */}
      <div className="etc-footer">
        <div className="etc-progress-meta">
          <span className="tabular">
            {solved} of {total} {unitLabel}
          </span>
          <strong className="tabular">{pct}%</strong>
        </div>

        <div
          className="etc-track"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${title} completion`}
        >
          <span className="etc-fill" style={{ width: `${pct}%` }} />
        </div>

        <div className="etc-pill">
          <span>{ctaLabel}</span>
          {isComplete ? (
            <Check size={14} strokeWidth={2.5} className="etc-arrow" aria-hidden="true" />
          ) : (
            <ArrowRight size={14} strokeWidth={2.1} className="etc-arrow" aria-hidden="true" />
          )}
        </div>
      </div>
    </motion.button>
  );
}

export type TopicCardProps = {
  categoryKey: string;
  index: number;
  total: number;
  solved: number;
  dark: boolean;
  onClick: () => void;
};

export function TopicCard({
  categoryKey,
  index,
  total,
  solved,
  dark,
  onClick,
}: TopicCardProps) {
  const config = getTopicConfig(categoryKey, index);
  const palette = dark ? config.dark : config.light;
  const title = getTopicDisplayTitle(categoryKey);

  return (
    <EditorialCard
      number={config.number}
      eyebrow={config.eyebrow}
      title={title}
      description={config.description}
      icon={config.icon}
      variant={config.variant}
      palette={palette}
      total={total}
      solved={solved}
      index={index}
      onClick={onClick}
    />
  );
}
