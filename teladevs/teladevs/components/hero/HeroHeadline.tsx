// The hero's whole design. Set in Syne (--font-display), chosen over nine
// other display faces after checking every one glyph by glyph for ą č ė į
// š ų ū ž: a face that drops an ogonek fails in the largest type on the
// site, in the site's own language.
//
// Built to hold ANY headline, not this one. The measure is in ch rather
// than rem so a longer or shorter string re-wraps on its own, and there
// are no hardcoded breaks or per-word spans to re-tune when the copy
// changes — which it will.
//
// leading-[1.05] rather than a flat 1.0: Lithuanian stacks ogonek
// descenders under macron and caron ascenders, and at display size marks
// that merely touch at 16px collide outright.
export default function HeroHeadline({ text }: { text: string }) {
  return (
    <h1
      data-hero-headline
      className="font-display max-w-[15ch] text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
    >
      {text}
    </h1>
  );
}
