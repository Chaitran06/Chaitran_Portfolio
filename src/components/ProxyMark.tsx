/** Proxy's monogram: an ink square holding a serif "p" with a terracotta full stop ("p." for "proxy."). */
export default function ProxyMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" fill="#20231F" />
      <text
        x="8.5"
        y="22.5"
        fontFamily="'Instrument Serif', Georgia, serif"
        fontSize="24"
        fontStyle="italic"
        fill="#F7F5EF"
      >
        p
      </text>
      <rect x="22" y="19" width="3.6" height="3.6" fill="#AD452D" />
    </svg>
  );
}

/** Wordmark: "proxy." in the display serif with a terracotta full stop. */
export function ProxyWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display leading-none tracking-[-0.01em] ${className}`}>
      proxy<span className="text-terra">.</span>
    </span>
  );
}
