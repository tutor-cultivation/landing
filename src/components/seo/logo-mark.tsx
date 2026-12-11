/** The Gymi mark: a royal-blue rounded square with a white division sign. Same drawing as src/app/icon.svg. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="16" className="fill-accent" />
      <g className="fill-accent-ink">
        <circle cx="32" cy="18" r="5" />
        <rect x="14" y="29" width="36" height="6" rx="3" />
        <circle cx="32" cy="46" r="5" />
      </g>
    </svg>
  );
}
