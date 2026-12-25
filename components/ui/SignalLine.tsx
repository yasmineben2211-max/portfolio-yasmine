/** Motif signature : une piste de circuit qui devient un signal. Purement décoratif. */
export default function SignalLine({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 40"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className}`}
      fill="none"
    >
      <path
        className="signal-path"
        pathLength={1}
        d="M0 20 H120 V8 H150 V32 H180 V20 H260 C275 20 280 4 295 4 C310 4 315 36 330 36 C345 36 350 12 362 12 C374 12 378 28 388 28 C398 28 400 20 410 20 H600"
        stroke="currentColor"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx="120" cy="20" r="3" fill="currentColor" />
      <circle cx="410" cy="20" r="3" fill="currentColor" />
    </svg>
  )
}
