export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path d="M18 30c0-8 6-14 14-14s14 6 14 14v6H18z" fill="currentColor" />
      <rect x="14" y="36" width="36" height="8" rx="3" fill="currentColor" opacity=".7" />
      <rect x="18" y="44" width="5" height="8" rx="1.5" fill="currentColor" />
      <rect x="41" y="44" width="5" height="8" rx="1.5" fill="currentColor" />
    </svg>
  );
}
