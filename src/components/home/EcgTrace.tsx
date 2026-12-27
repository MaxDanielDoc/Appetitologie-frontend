/**
 * The heartbeat line under the hero title: an ECG trace that draws once,
 * then a faint pulse keeps running along it (the experiment is still
 * running). Pure CSS (globals.css, "Hero monitor"); decorative only.
 */

// One heartbeat (P wave, QRS complex, T wave) in relative commands, so it can
// be placed anywhere on the 0..1000 x 0..80 trace with a single H command.
const beat = (x: number) =>
  `H${x} q10 -9 20 0 h16 l6 5 l9 -42 l11 68 l8 -37 h20 q16 -16 32 0`;
const TRACE = `M0 50 ${[90, 420, 750].map(beat).join(" ")} H1000`;

export function EcgTrace({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={["hero-monitor__trace", className].filter(Boolean).join(" ")}
      viewBox="0 0 1000 80"
      preserveAspectRatio="none"
    >
      {/* pathLength normalises the dash maths at every rendered width */}
      <path d={TRACE} pathLength={1000} className="hero-monitor__line" />
      <path d={TRACE} pathLength={1000} className="hero-monitor__pulse" />
    </svg>
  );
}
