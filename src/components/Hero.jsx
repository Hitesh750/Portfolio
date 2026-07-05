import { useEffect, useState } from "react";
import { profile, codeSnippet } from "../data/portfolioData";

function CodeWindow() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (visibleLines >= codeSnippet.length) return;
    const currentLine = codeSnippet[visibleLines].text;

    if (charCount < currentLine.length) {
      const t = setTimeout(() => setCharCount((c) => c + 1), 18);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setVisibleLines((v) => v + 1);
      setCharCount(0);
    }, 220);
    return () => clearTimeout(t);
  }, [charCount, visibleLines]);

  const colorClass = {
    muted: "text-muted",
    ink: "text-ink",
    amber: "text-amber",
    teal: "text-teal",
  };

  return (
    <div className="rounded-xl border border-line bg-surface shadow-2xl shadow-black/40 overflow-hidden">
      <div className="flex items-center gap-2 border-b border-line bg-surface-raised px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">developer.js</span>
      </div>
      <pre className="p-6 font-mono text-sm leading-relaxed min-h-[220px]">
        {codeSnippet.slice(0, visibleLines).map((line, i) => (
          <div key={i} className={colorClass[line.color]}>
            {line.text || "\u00A0"}
          </div>
        ))}
        {visibleLines < codeSnippet.length && (
          <div className={colorClass[codeSnippet[visibleLines].color]}>
            {codeSnippet[visibleLines].text.slice(0, charCount)}
            <span className="caret border-r-2 border-amber ml-0.5" />
          </div>
        )}
      </pre>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center w-full">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-teal mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
            {profile.availability}
          </span>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-ink">
            Hi, I'm {profile.name}.
            <br />
            I build things for{" "}
            <span className="text-gradient-amber">the web.</span>
          </h1>

          <p className="mt-6 text-lg text-muted max-w-md">
            {profile.tagline} Based in {profile.location}, working with
            clients everywhere.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#work"
              className="rounded-md bg-amber px-6 py-3 font-medium text-void hover:bg-amber-dim transition-colors"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="rounded-md border border-line px-6 py-3 font-medium text-ink hover:border-teal hover:text-teal transition-colors"
            >
              Start a project
            </a>
          </div>
        </div>

        <div className="reveal" style={{ animationDelay: "0.15s" }}>
          <CodeWindow />
        </div>
      </div>
    </section>
  );
}
