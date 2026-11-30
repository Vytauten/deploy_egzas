// leading-[1.06] rather than the flat 1.0 that comes with text-6xl.
// Lithuanian stacks ogonek descenders under macron ascenders — "Jūsų"
// over "augti", "skaitmeninėje" over "erdvėje" — and at 1.0 those marks
// very nearly touch. The looser line is set for the language the site is
// actually written in, rather than inherited from a scale tuned on
// diacritic-free English.
export default function HeroHeadline({ text }: { text: string }) {
  return (
    <h1
      data-hero-headline
      className="max-w-3xl text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl"
    >
      {text}
    </h1>
  );
}
