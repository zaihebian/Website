import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { team } from "@/lib/team";

/**
 * Quiet pointer to /team: four faces and one sentence, so the full roster lives
 * on its own page instead of stretching the home page.
 */
export default function TeamTeaser() {
  const core = team.filter((member) => member.group === "team");

  return (
    <section id="team" className="relative scroll-mt-20 px-4 py-14 sm:px-6 lg:py-16" data-track-section="team-teaser">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)] lg:items-center lg:gap-16">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Team</p>
            <h2 className="mt-3 max-w-sm text-2xl font-semibold leading-[1.12] tracking-tighter text-[var(--ink)] sm:text-[1.75rem]">
              The people behind the systems.
            </h2>
            <Link
              href="/team"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] underline underline-offset-4 transition hover:text-[var(--ink)]"
              data-track-click="team-teaser-link"
            >
              Meet the team
              <span aria-hidden="true">→</span>
            </Link>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex items-center">
                {core.map((member, index) => (
                  <Image
                    key={member.id}
                    src={member.photo}
                    alt={member.name}
                    width={56}
                    height={56}
                    className={`h-14 w-14 rounded-full object-cover object-top ring-2 ring-white ${
                      index === 0 ? "" : "-ml-3"
                    }`}
                  />
                ))}
              </div>
              <p className="max-w-sm text-[15px] leading-snug tracking-tight text-[var(--ink-dim)]">
                Two founders, a delivery team across Ireland and the US, and advisors who have run product, sales and
                marketing at Microsoft, Google and FIFA.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
