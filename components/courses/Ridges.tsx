/** Layered Himalayan ridgeline that sits along the bottom of a dark panel. */
export default function Ridges({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 240"
      preserveAspectRatio="xMidYMax slice"
      className={`absolute inset-x-0 bottom-0 w-full ${className}`}
    >
      <path
        className="fill-pine-700/40"
        d="M0 240V130L110 70L190 118L320 28L430 112L520 74L640 142L770 50L880 120L990 66L1100 128L1200 84V240Z"
      />
      <path
        className="fill-pine-700/50"
        d="M0 240V186L150 134L280 184L420 126L560 190L700 144L840 194L980 138L1090 182L1200 150V240Z"
      />
    </svg>
  );
}
