import { profile } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

/** Two columns: experience on the left; education on the right (stacked on small screens). */
export default function Journey() {
  return (
    <Section id="journey" index="05 / Background" title="Experience & education.">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-7 lg:pr-10">
          <h3 className="meta mb-3">Experience &amp; leadership</h3>
          <ol className="border-t border-ink">
            {profile.experience.map((x, i) => (
              <Reveal key={x.role + x.org} delay={i * 60}>
                <li className="border-b border-rule py-5">
                  <p className="font-mono text-[11.5px] tracking-[0.02em] text-stone">{x.period}</p>
                  <h4 className="mt-1.5 text-[16px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                    {x.role}
                    <span className="font-medium text-forest"> · {x.org}</span>
                  </h4>
                  <ul className="mt-2.5 space-y-1.5 text-[14px] leading-relaxed text-stone">
                    {x.points.map((pt) => (
                      <li key={pt} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-terra">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10">
          <div>
            <h3 className="meta mb-3">Education</h3>
            <ol className="border-t border-ink">
              {profile.education.map((e, i) => (
                <Reveal key={e.school} delay={i * 60}>
                  <li className="border-b border-rule py-5">
                    <p className="font-mono text-[11.5px] tracking-[0.02em] text-stone">{e.period}</p>
                    <div className="mt-2 flex items-center gap-3">
                      {e.logo && (
                        <img
                          src={e.logo}
                          alt={`${e.school} logo`}
                          width={36}
                          height={36}
                          loading="lazy"
                          className="h-9 w-9 shrink-0 object-contain"
                        />
                      )}
                      <div>
                        <h4 className="text-[16px] font-semibold leading-snug tracking-[-0.01em] text-ink">{e.school}</h4>
                        <p className="mt-0.5 text-sm font-medium text-forest">{e.degree}</p>
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}
