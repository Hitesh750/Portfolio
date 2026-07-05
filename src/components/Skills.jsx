import { skills } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-24 bg-surface/40">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-sm text-amber-dim mb-3">02. Skills</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-12">
          Tools I reach for
        </h2>

        <div className="grid sm:grid-cols-3 gap-8">
          {skills.map((group) => (
            <div key={group.group}>
              <h3 className="font-mono text-sm text-teal mb-4">
                {group.group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
