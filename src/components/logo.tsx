/** The Coaade mark: two slanted bars, as on coaade.com */
export function CoaadeMark({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <g transform="translate(4.1, 0)">
        <rect x="6" y="2" width="3" height="20" transform="rotate(15 6 2)" fill="currentColor" />
        <rect x="12" y="2" width="3" height="20" transform="rotate(15 12 2)" fill="currentColor" />
      </g>
    </svg>
  );
}
