import { profile } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

/** Skills index: categories side by side in a ruled grid, each skill as its own scannable tag. */
export default function Skills() {
  return (
    <Section id="skills" index="06 / Expertise" title="Technical toolkit.">
      <div className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
        {profile.skills.map((s, i) => (
          <Reveal
            key={s.group}
            delay={(i % 3) * 60}
            className="border-b border-rule py-6 sm:pr-6 sm:max-lg:[&:nth-child(even)]:border-l sm:max-lg:[&:nth-child(even)]:pl-6 lg:[&:not(:nth-child(3n+1))]:border-l lg:[&:not(:nth-child(3n+1))]:pl-6"
          >
            <div className="flex items-baseline gap-3">
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-[16px] font-bold tracking-[-0.02em] text-ink">{s.group}</h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {s.items.map((item) => (
                <li
                  key={item}
                  className="border border-rule bg-[#fbfaf6] px-2 py-0.5 text-[12.5px] font-medium text-ink transition-colors duration-200 hover:border-forest hover:bg-sage hover:text-forest"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
