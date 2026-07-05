import { testimonials } from "../data/portfolioData";

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-24 bg-surface/40">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-sm text-amber-dim mb-3">04. Testimonials</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-12">
          What clients say
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-xl border border-line bg-surface p-6 flex flex-col"
            >
              <span className="font-display text-4xl text-amber leading-none">
                "
              </span>
              <blockquote className="mt-2 text-sm text-muted leading-relaxed flex-1">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 pt-5 border-t border-line">
                <div className="font-medium text-ink">{t.name}</div>
                <div className="text-xs text-muted font-mono">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
