import { about, stats } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-12">
        <div className="md:col-span-3">
          <p className="font-mono text-sm text-amber-dim mb-3">01. About</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-6">
            The person behind the code
          </h2>
          <div className="space-y-4 text-muted leading-relaxed">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 grid grid-cols-2 gap-4 content-start">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-line bg-surface p-5"
            >
              <div className="font-display text-3xl font-semibold text-amber">
                {s.value}
              </div>
              <div className="mt-1 text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
