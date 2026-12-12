import { profile } from "../data/profile";
import SystemFigure from "./SystemFigure";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" index="02 / About" title="Research-minded, production-aware.">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="mx-auto w-full max-w-[280px] md:col-span-3 md:max-w-none md:pr-4">
          <SystemFigure />
        </Reveal>
        <div className="space-y-5 text-[17px] leading-[1.7] text-ink md:col-span-6">
          {profile.about.map((p, i) => (
            <Reveal key={p} delay={i * 80}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
        <ol className="border-t border-ink md:col-span-3">
          {profile.focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <li className="border-b border-rule py-5">
                <p className="label">{String.fromCharCode(65 + i)} /</p>
                <h3 className="mt-2 text-[15px] font-semibold tracking-[-0.01em] text-ink">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone">{f.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
