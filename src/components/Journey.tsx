import { profile } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

/** Two columns: experience on the left, education on the right (stacked on small screens). */
export default function Journey() {
  return (
    <Section id="journey" index="05 / Background" title="Experience & education.">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-7 lg:pr-10">
          <h3 className="meta mb-4">Experience &amp; leadership</h3>
          <ol className="border-t border-ink">
            {profile.experience.map((x, i) => (
              <Reveal key={x.role + x.org} delay={i * 60}>
                <li className="border-b border-rule py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-[16px] font-semibold tracking-[-0.01em] text-ink">{x.role}</h4>
                    <p className="font-mono text-[12px] text-stone">{x.period}</p>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-forest">{x.org}</p>
                  <ul className="mt-2.5 space-y-1 text-[14px] leading-relaxed text-stone">
                    {x.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10">
          <h3 className="meta mb-4">Education</h3>
          <ol className="border-t border-ink">
            {profile.education.map((e, i) => (
              <Reveal key={e.school} delay={i * 60}>
                <li className="border-b border-rule py-5">
                  <p className="font-mono text-[12px] text-stone">{e.period}</p>
                  <h4 className="mt-1 text-[16px] font-semibold tracking-[-0.01em] text-ink">{e.school}</h4>
                  <p className="mt-0.5 text-sm font-medium text-forest">{e.degree}</p>
                  {e.notes && <p className="mt-2 text-[14px] leading-relaxed text-stone">{e.notes}</p>}
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
