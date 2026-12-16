import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

interface SegmentedBarProps {
  /** 0..1 fill. When undefined, the bar scans in a loop. */
  value?: number | null;
  segments?: number;
  label: string;
  className?: string;
}

/** Geiger-counter style segmented progress bar. */
export function SegmentedBar({ value, segments = 24, label, className = "" }: SegmentedBarProps) {
  const reduced = usePrefersReducedMotion();
  const indeterminate = value === undefined || value === null;
  const staticValue = indeterminate ? 0.5 : value;
  const filled = Math.round(Math.min(1, Math.max(0, staticValue)) * segments);

  return (
    <div className={className}>
      <div
        className="flex items-stretch gap-[3px]"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={indeterminate ? undefined : Math.round(staticValue * 100)}
      >
        {Array.from({ length: segments }).map((_, index) => {
          const on = index < filled;
          return (
            <span
              key={index}
              aria-hidden="true"
              className={[
                "seg",
                indeterminate
                  ? reduced
                    ? on
                      ? "seg-on"
                      : ""
                    : "seg-sweep"
                  : on
                    ? "seg-on"
                    : "",
              ].join(" ")}
              style={
                indeterminate && !reduced
                  ? { animationDelay: `${(index % 8) * 0.07}s` }
                  : undefined
              }
            />
          );
        })}
      </div>
    </div>
  );
}
