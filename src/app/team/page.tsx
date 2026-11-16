import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ConsultationProvider from "@/components/ConsultationProvider";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import ConsultationCta from "@/components/ConsultationCta";
import { VisitorTracker } from "@/components/VisitorTracker";
import { SITE_URL } from "@/lib/site";
import { team } from "@/lib/team";

const description =
  "The people behind LiqenTech: two founders building AI booking and automation systems, a delivery team across Ireland and the US, and advisors from Microsoft, Google, FIFA and Enterprise Ireland.";

export const metadata: Metadata = {
  title: "Team",
  description,
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Team — LiqenTech",
    description,
    url: `${SITE_URL}/team`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Team — LiqenTech",
    description,
  },
};

const groups = [
  {
    id: "founders",
    title: "Founders & team",
    blurb: "The people who scope the work, build it, and stay around to run it.",
    members: team.filter((member) => member.group === "team"),
  },
  {
    id: "advisors",
    title: "Advisors & mentors",
    blurb:
      "Operators who have done this before — at Microsoft and Google, inside Enterprise Ireland and the Local Enterprise Office, and across the Chinese and Western markets.",
    members: team.filter((member) => member.group === "advisors"),
  },
];

export default function TeamPage() {
  const teamJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LiqenTech",
    url: SITE_URL,
    employee: team
      .filter((member) => member.group === "team")
      .map((member) => ({
        "@type": "Person",
        name: member.name,
        jobTitle: member.role,
        image: `${SITE_URL}${member.photo}`,
        description: member.bio,
      })),
    member: team
      .filter((member) => member.group === "advisors")
      .map((member) => ({
        "@type": "Person",
        name: member.name,
        jobTitle: member.role,
        image: `${SITE_URL}${member.photo}`,
        description: member.bio,
      })),
  };

  return (
    <ConsultationProvider>
      <VisitorTracker />
      <SiteNav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamJsonLd) }} />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-36 sm:px-6" data-track-section="team">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Team</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-tighter text-[var(--ink)] sm:text-5xl lg:text-6xl">
            The people you will actually work with.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ink-dim)]">
            No account managers, no bench of subcontracted teams. The people who scope a project are the people who
            build it, and the advisors around us have run the same work at Microsoft, Google, FIFA and Enterprise
            Ireland.
          </p>
        </Reveal>

        {groups.map((group) => (
          <section key={group.id} className="mt-16 sm:mt-20" aria-labelledby={`${group.id}-heading`}>
            <Reveal>
              <h2 id={`${group.id}-heading`} className="text-2xl font-semibold tracking-tighter text-[var(--ink)] sm:text-[1.75rem]">
                {group.title}
              </h2>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--ink-faint)]">{group.blurb}</p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {group.members.map((member, index) => (
                <Reveal key={member.id} delay={(index % 2) * 0.06}>
                  <article className="glass flex h-full flex-col rounded-3xl p-6 sm:p-7">
                    <div className="flex items-center gap-4">
                      <Image
                        src={member.photo}
                        alt={member.name}
                        width={96}
                        height={96}
                        className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top"
                      />
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)]">{member.name}</h3>
                        <p className="mt-1 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.14em] text-[var(--accent)]">
                          {member.role}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--ink-faint)]">{member.bio}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-20" aria-labelledby="team-cta">
          <Reveal>
            <div className="glass rounded-3xl p-8 text-center sm:p-12">
              <h2 id="team-cta" className="text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
                Bring us the process that eats your week.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--ink-dim)]">
                One conversation with the people who would build it, not a sales handoff. And if you would rather be on
                this page than reading it, we are hiring.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ConsultationCta label="Book a consultation" tracking="team-final-cta" />
                <Link
                  href="/careers"
                  className="btn-secondary"
                  data-track-click="team-careers-link"
                >
                  See open roles
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </ConsultationProvider>
  );
}
