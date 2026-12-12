import { profile } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

/** Publication-style entries built only from verified profile data (research projects + publications). */
export default function Research() {
  const studies = profile.projects.filter((p) => p.category === "Research");
  let n = 0;

  return (
    <Section
      id="research"
      index="04 / Research"
      title="Questions worth measuring."
      subtitle="Research work and publications. Results are reported as measured, against baselines."
    >
      <div className="grid border-t border-ink md:grid-cols-2">
        {studies.map((s) => {
          n += 1;
          const table = n;
          return (
            <Reveal key={s.id} className="border-b border-rule py-8 md:pr-10 md:[&:nth-child(even)]:border-l md:[&:nth-child(even)]:pl-10">
              <article>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="label">R / {String(n).padStart(2, "0")}</p>
                  <p className="meta text-stone">{s.context}</p>
                </div>
                <h3 className="mt-4 font-display text-[2rem] leading-[1.05] tracking-[-0.01em] text-ink">{s.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-stone">{s.summary}</p>
                {s.metrics.length > 0 && (
                  <figure className="mt-6">
                    <table className="w-full border-t border-ink text-left text-sm">
                      <tbody>
                        {s.metrics.map((m) => (
                          <tr key={m.label} className="border-b border-rule">
                            <th scope="row" className="py-2.5 pr-4 font-normal text-stone">
                              {m.label}
                            </th>
                            <td className="py-2.5 text-right font-mono font-medium text-ink">{m.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <figcaption className="meta mt-2">Table {table} — Reported results</figcaption>
                  </figure>
                )}
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-semibold">
                  {s.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="link">
                      Code on {l.label} ↗
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}

        {profile.publications.map((p) => {
          n += 1;
          return (
            <Reveal key={p.title} className="border-b border-rule py-8 md:pr-10 md:[&:nth-child(even)]:border-l md:[&:nth-child(even)]:pl-10">
              <article>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="label">R / {String(n).padStart(2, "0")}</p>
                  <p className="meta text-stone">Published · Journal article · {p.year}</p>
                </div>
                <h3 className="mt-4 font-display text-[2rem] leading-[1.05] tracking-[-0.01em] text-ink">{p.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-stone">{p.venue}.</p>
                <p className="mt-3 text-sm leading-relaxed text-stone">
                  <span className="meta mr-2">Authors</span>
                  {p.authors}
                </p>
                <div className="mt-6 text-[13px] font-semibold">
                  <a href={p.url} target="_blank" rel="noreferrer" className="link">
                    Read the abstract ↗
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
