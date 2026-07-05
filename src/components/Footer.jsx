import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}. All Rights Reserved
        </p>
        <p>Turning Ideas into Powerful Digital Products — Let's Build Something</p>
      </div>
    </footer>
  );
}
