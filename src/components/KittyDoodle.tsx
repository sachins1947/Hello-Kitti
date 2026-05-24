export function KittyDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" className={className} aria-hidden>
      <ellipse cx="60" cy="65" rx="48" ry="40" fill="#fff" stroke="#2a1a22" strokeWidth="2.5" />
      <path d="M18 40 L8 14 L40 32 Z" fill="#fff" stroke="#2a1a22" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M102 40 L112 14 L80 32 Z" fill="#fff" stroke="#2a1a22" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="42" cy="62" r="4" fill="#2a1a22" />
      <circle cx="78" cy="62" r="4" fill="#2a1a22" />
      <ellipse cx="60" cy="72" rx="4" ry="3" fill="#ffb547" />
      <g stroke="#2a1a22" strokeWidth="1.8" strokeLinecap="round">
        <line x1="18" y1="68" x2="34" y2="66" />
        <line x1="18" y1="74" x2="34" y2="72" />
        <line x1="86" y1="66" x2="102" y2="68" />
        <line x1="86" y1="72" x2="102" y2="74" />
      </g>
      <g transform="translate(82 32)">
        <ellipse cx="0" cy="6" rx="10" ry="6" fill="#ff3b8b" stroke="#2a1a22" strokeWidth="2" />
        <ellipse cx="14" cy="6" rx="10" ry="6" fill="#ff3b8b" stroke="#2a1a22" strokeWidth="2" />
        <circle cx="7" cy="6" r="3" fill="#ffd0e2" stroke="#2a1a22" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
