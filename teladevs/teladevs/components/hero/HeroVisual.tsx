// Three sheets of glass stacked in depth over a two-temperature light
// field. Decorative only (aria-hidden); the entrance and the ambient
// drift are driven by HeroAnimator through [data-float].
//
// Abstract on purpose, and abstract in a particular way. What stood here
// before drew a browser window with grey bars inside it, which read as a
// page that had not finished loading — the worst thing a hero can say to
// someone deciding whether this developer ships working sites. Nothing
// here resembles content, so there is nothing left to mistake it for.
//
// The depth is real rather than drawn: the sheets differ in scale, angle
// and elevation, each frosting the light behind it, so the stack reads
// front-to-back instead of as flat shapes overlapping.
export default function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-md"
    >
      {/* The light the glass has to work with. Blurred far past its own
          edges so the sheets refract something continuous rather than a
          visible blob with a boundary.

          Masked rather than clipped. overflow-hidden cut the glow off at
          the container and left a soft-cornered rectangle hanging in the
          page — a panel nobody drew. A radial mask fades it to nothing
          instead, so the light has no edge at all. */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: "radial-gradient(closest-side, #000 58%, transparent)",
          WebkitMaskImage:
            "radial-gradient(closest-side, #000 58%, transparent)",
        }}
      >
        <div
          data-float
          className="absolute -left-[12%] top-[2%] size-3/5 rounded-full bg-[var(--decor-cool)] opacity-45 blur-3xl"
        />
        <div
          data-float
          className="absolute -right-[8%] top-[38%] size-1/2 rounded-full bg-[var(--decor-warm)] opacity-30 blur-3xl"
        />
        <div
          data-float
          className="absolute bottom-[2%] left-[22%] size-1/2 rounded-full bg-[var(--decor-cool)] opacity-25 blur-3xl"
        />
      </div>

      {/* Back sheet: largest, flattest, furthest from the light. */}
      <div
        data-float
        className="sheet absolute inset-[14%] rounded-[1.75rem] opacity-70"
        style={{ transform: "rotate(-9deg) scale(1.02)" }}
      />

      {/* Middle sheet. */}
      <div
        data-float
        className="sheet absolute inset-[17%] rounded-[1.6rem] opacity-85"
        style={{ transform: "rotate(-3.5deg)" }}
      />

      {/* Front sheet: the one the highlight is for. */}
      <div
        data-float
        className="sheet absolute inset-[20%] rounded-[1.5rem]"
        style={{ transform: "rotate(2.5deg)" }}
      />
    </div>
  );
}
