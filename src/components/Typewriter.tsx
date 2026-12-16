import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

interface TypewriterProps {
  text: string;
  className?: string;
  speed?: number;
  startDelay?: number;
  /** When true, start as soon as the element is in view. */
  once?: boolean;
  caret?: boolean;
}

/**
 * Types text in when it scrolls into view.
 * Reduced motion: shows the full text immediately.
 * Screen readers always get the full text through aria-label.
 */
export function Typewriter({
  text,
  className = "",
  speed = 28,
  startDelay = 180,
  once = true,
  caret = true,
}: TypewriterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, margin: "-10% 0px -10% 0px" });
  const reduced = usePrefersReducedMotion();
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (reduced) {
      setCount(text.length);
      return;
    }
    if (!inView || started.current) return;
    started.current = true;

    let index = 0;
    let interval: number | undefined;
    const delay = window.setTimeout(() => {
      setCount(1);
      interval = window.setInterval(() => {
        index += 1;
        setCount(index);
        if (index >= text.length && interval) {
          window.clearInterval(interval);
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(delay);
      if (interval) window.clearInterval(interval);
    };
  }, [inView, reduced, speed, startDelay, text]);

  const shown = reduced ? text : text.slice(0, count);
  const done = shown.length >= text.length;

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{shown}</span>
      {caret && !done && !reduced ? (
        <span className="tw-caret" aria-hidden="true" />
      ) : null}
    </span>
  );
}
