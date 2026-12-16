import type { EventData } from "../lib/types";
import { isMissing } from "../lib/format";

export function Placeholder({
  data,
  className = "",
}: {
  data: EventData;
  className?: string;
}) {
  return <span className={`placeholder-tag ${className}`}>{data.ui.placeholder}</span>;
}

/** Renders a value from event.json, or the themed placeholder when it is null / empty / "TBA". */
export function Field({
  data,
  value,
  className = "",
}: {
  data: EventData;
  value: string | number | null | undefined;
  className?: string;
}) {
  if (isMissing(value)) {
    return <Placeholder data={data} className={className} />;
  }
  return <>{value}</>;
}
