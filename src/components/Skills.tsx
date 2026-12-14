import { profile } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

/**
 * Six-category Swiss grid. Each category leads with its core skills in ink, then lists the
 * remaining skills as quieter text. No boxes, badges or proficiency ratings.
 */
export default function Skills() {
  return (
    <Section id="skills" index="06 / Expertise" title="Technical toolkit.">
      <div className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
        {profile.skills.map((s, i) => {
          const core = s.core.filter((c) => s.items.includes(c));
          const rest = s.items.filter((item) => !core.includes(item));
          return (
            <Reveal
              key={s.group}
              delay={(i % 3) * 60}
              className="border-b border-rule py-6 sm:pr-6 sm:max-lg:[&:nth-child(even)]:border-l sm:max-lg:[&:nth-child(even)]:pl-6 lg:[&:not(:nth-child(3n+1))]:border-l lg:[&:not(:nth-child(3n+1))]:pl-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[16px] font-bold tracking-[-0.02em] text-ink">{s.group}</h3>
              </div>

              <ul className="mt-4 flex flex-wrap gap-x-2.5 gap-y-1" aria-label={`${s.group}: core skills`}>
                {core.map((item, j) => (
                  <li key={item} className="text-[15px] font-semibold leading-snug text-ink">
                    {item}
                    {j < core.length - 1 && <span className="ml-2.5 font-normal text-terra" aria-hidden="true">/</span>}
                  </li>
                ))}
              </ul>

              {rest.length > 0 && (
                <p className="mt-3 border-t border-rule pt-3 text-[13.5px] leading-[1.75] text-stone">
                  {rest.map((item, j) => (
                    <span key={item}>
                      <span className="whitespace-nowrap">{item}</span>
                      {j < rest.length - 1 && " · "}
                    </span>
                  ))}
                </p>
              )}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
