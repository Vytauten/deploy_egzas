// Decorative visual anchor: soft gradient shapes drifting over a dot grid,
// with an abstract browser frame. Purely presentational (aria-hidden);
// entrance + ambient motion is driven by HeroAnimator via [data-float].
export default function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-border bg-surface"
    >
      <svg className="absolute inset-0 size-full text-border">
        <pattern
          id="hero-dots"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#hero-dots)" />
      </svg>

      <div
        data-float
        className="absolute -left-10 top-6 size-44 rounded-full bg-accent/25 blur-3xl"
      />
      <div
        data-float
        className="absolute -right-8 top-1/3 size-52 rounded-full bg-success/15 blur-3xl"
      />
      <div
        data-float
        className="absolute bottom-2 left-14 size-40 rounded-full bg-accent/15 blur-3xl"
      />

      <div
        data-float
        className="absolute inset-x-8 top-[30%] rounded-xl border border-border bg-background/70 p-4 shadow-sm backdrop-blur sm:inset-x-12"
      >
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-2.5 w-3/4 rounded bg-border" />
          <div className="h-2.5 w-1/2 rounded bg-border" />
          <div className="h-2.5 w-2/3 rounded bg-border" />
        </div>
      </div>
    </div>
  );
}
