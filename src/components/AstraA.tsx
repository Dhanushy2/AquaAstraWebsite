/**
 * The "A" of "Astra" with the brand mark's touches: a pointed apex, a bowed
 * left leg, and the crossbar swapped for a rising swoosh that ends in a dot.
 * Its width, cap height (0.7em) and stem weight follow the system sans' own
 * semibold "A", so it sits in a word like the letters around it, in the text's
 * own colour, or in a top-to-bottom `gradient` when the word around it is
 * gradient text (which, clipped to text, can't reach an SVG). Screen readers
 * still hear a plain "A".
 */
export default function AstraA({
  className = "",
  gradient,
}: {
  className?: string;
  /** Colour stops, top to bottom. */
  gradient?: string[];
}) {
  const gradientId = "astra-a-gradient";
  return (
    <>
      <svg
        viewBox="-65 0 925 780"
        aria-hidden="true"
        className={`-ml-[0.02em] mr-[0.04em] inline-block h-[0.7em] w-[0.83em] align-baseline ${className}`}
        fill={gradient ? `url(#${gradientId})` : "currentColor"}
      >
        {gradient && (
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              {gradient.map((color, i) => (
                <stop key={i} offset={i / (gradient.length - 1)} stopColor={color} />
              ))}
            </linearGradient>
          </defs>
        )}
        {/* Left leg, bowed; both legs thin toward a narrow, pointed apex, and
            their inner edges meet high up so the space above the swoosh stays open. */}
        <path d="M306 0C224 260 102 540 0 780h190c64-190 112-400 138-640L350 0z" />
        {/* Right leg. */}
        <path d="M306 0h44l350 780H510L332 140z" />
        {/* The swoosh: its tail reaches past the left leg, cut slanted, and it
            tapers to a point past the right leg; the negative margin tucks the
            tail into the word space. */}
        <path d="M-30 556C200 466 440 376 700 324 460 436 210 566-55 686z" />
        {/* The dot, apart from the tip and on the swoosh's line. */}
        <circle cx="803" cy="302" r="50" />
      </svg>
      <span className="sr-only">A</span>
    </>
  );
}
