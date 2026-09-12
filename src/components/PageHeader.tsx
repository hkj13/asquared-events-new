import AnimatedText from "./AnimatedText";
import Reveal from "./Reveal";

export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="mx-auto max-w-edge px-5 pb-14 pt-36 md:px-10 md:pb-20 md:pt-48">
      <Reveal>
        <p className="eyebrow text-gold-deep">{eyebrow}</p>
      </Reveal>
      <AnimatedText
        el="h1"
        text={title}
        delay={0.1}
        className="mt-6 max-w-5xl font-display text-5xl font-normal leading-[0.98] tracking-tight text-ink sm:text-6xl md:text-7xl"
      />
      {intro && (
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl">
            {intro}
          </p>
        </Reveal>
      )}
    </header>
  );
}
