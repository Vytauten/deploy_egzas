export default function HeroHeadline({ text }: { text: string }) {
  return (
    <h1
      data-hero-headline
      className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
    >
      {text}
    </h1>
  );
}
