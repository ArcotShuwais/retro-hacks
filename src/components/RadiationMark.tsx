/** Original generic radiation trefoil mark. */
export function RadiationMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.65" />
      <g fill="currentColor">
        <path d="M18.5 8.62 A27 27 0 0 1 45.5 8.62 L36 25.07 A8 8 0 0 0 28 25.07 Z" />
        <path
          d="M18.5 8.62 A27 27 0 0 1 45.5 8.62 L36 25.07 A8 8 0 0 0 28 25.07 Z"
          transform="rotate(120 32 32)"
        />
        <path
          d="M18.5 8.62 A27 27 0 0 1 45.5 8.62 L36 25.07 A8 8 0 0 0 28 25.07 Z"
          transform="rotate(240 32 32)"
        />
        <circle cx="32" cy="32" r="6.5" />
      </g>
    </svg>
  );
}
