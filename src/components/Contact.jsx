import { profile } from "../data/portfolioData";

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-sm text-amber-dim mb-3">
          05. Contact
        </p>

        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-4">
          Let's Work Together
        </h2>

        <p className="text-muted mb-12 max-w-2xl">
          I'm available for new projects, startup collaborations,
          AI solutions, and full-stack development opportunities.
          Feel free to contact me anytime.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Contact Information */}
          <div className="rounded-xl border border-line bg-surface p-6">
            <p className="font-mono text-xs text-muted uppercase tracking-wider mb-5">
              Contact Information
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-xs text-muted mb-1">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-ink hover:text-teal break-all"
                >
                  {profile.email}
                </a>
              </div>

              <div className="border-t border-line pt-5">
                <p className="text-xs text-muted mb-1">Phone</p>
                <a
                  href={`tel:${profile.phone}`}
                  className="text-ink hover:text-teal"
                >
                  {profile.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="rounded-xl border border-line bg-surface p-6">
            <p className="font-mono text-xs text-muted uppercase tracking-wider mb-5">
              Connect With Me
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink hover:text-teal"
              >
                GitHub ↗
              </a>

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink hover:text-teal"
              >
                LinkedIn ↗
              </a>

              <a
                href={profile.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink hover:text-teal"
              >
                Twitter ↗
              </a>
            </div>
          </div>

          {/* Resume */}
          <div className="rounded-xl border border-line bg-surface p-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-muted uppercase tracking-wider mb-3">
                Resume
              </p>

              <p className="text-sm text-muted mb-6">
                Download my latest resume to explore my experience,
                projects, and technical skills.
              </p>
            </div>

            <a
              href={profile.resumeUrl}
              download
              className="block rounded-lg bg-amber px-5 py-3 text-center font-medium text-void hover:bg-amber-dim transition-colors"
            >
              Download Resume ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}