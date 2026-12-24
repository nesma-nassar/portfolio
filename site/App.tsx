import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode, SVGProps } from 'react';
import {
  about,
  achievements,
  achievementsNote,
  activities,
  contact,
  education,
  interests,
  interestsNote,
  nav,
  profile,
  projects,
  skills,
  skillsNote,
} from './data';

/* ---------------------------------------------------------------- icons */

function IconLinkedIn(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.65c0-1.35-.03-3.1-1.9-3.1-1.9 0-2.2 1.47-2.2 2.99V21h-4V9Z" />
    </svg>
  );
}

function IconGitHub(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.2c-3.34.72-4.04-1.5-4.04-1.5-.55-1.4-1.34-1.77-1.34-1.77-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function IconArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <path d="M6 18 18 6M9 6h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconDownload(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconMenu(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

function IconClose(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------- utilities */

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            observer.unobserve(el);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

function SectionHead({ number, title, lead }: { number: string; title: string; lead?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="kicker">{number}</p>
      <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.1] tracking-[-0.01em]">{title}</h2>
      {lead ? <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{lead}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------- nav */

function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-shell items-center justify-between px-6">
        <a href="#top" className="group flex items-baseline gap-2" aria-label="Back to top">
          <span className="font-display text-[19px] leading-none tracking-tight">{profile.firstName}</span>
          <span className="font-display text-[19px] italic leading-none text-navy-700/70">Abdellatif</span>
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="underline-sweep text-[13.5px] text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn"
            className="text-muted transition-colors hover:text-ink"
          >
            <IconLinkedIn className="h-[18px] w-[18px]" />
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            className="text-muted transition-colors hover:text-ink"
          >
            <IconGitHub className="h-[18px] w-[18px]" />
          </a>
          <a
            href={`mailto:${contact.primaryEmail}`}
            className="ml-2 rounded-full border border-navy-900/20 px-4 py-2 text-[13px] font-medium transition-colors hover:border-navy-900/50 hover:bg-navy-900 hover:text-cream"
          >
            Email
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="rounded-full border border-navy-900/15 p-2 md:hidden"
        >
          {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-cream px-6 pb-8 pt-4 md:hidden">
          <nav aria-label="Sections" className="flex flex-col">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="border-b border-line/70 py-3.5 font-display text-xl"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-6 flex items-center gap-5">
            <a href={contact.linkedin} target="_blank" rel="noreferrer noopener" className="flex items-center gap-2 text-sm text-muted">
              <IconLinkedIn className="h-4 w-4" /> LinkedIn
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer noopener" className="flex items-center gap-2 text-sm text-muted">
              <IconGitHub className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

/* ------------------------------------------------------------------ hero */

function Hero() {
  const rows = [
    { label: 'University', value: profile.university },
    { label: 'Studying', value: 'BSc Computer Science, second year' },
    { label: 'Focus', value: 'Software development, AI, data science, bioinformatics' },
    { label: 'Open to', value: 'International internships, scholarships, research, hackathon teams' },
  ];

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(120%_80%_at_75%_-10%,rgba(169,195,218,0.35),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-shell px-6 pb-20 pt-14 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="grid items-start gap-14 lg:grid-cols-[1.42fr_0.58fr] lg:gap-16">
          <Reveal>
            <p className="kicker">Computer science · Innovation University, Egypt</p>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,5.6vw,4.4rem)] leading-[1.03] tracking-[-0.02em]">
              Hello, I’m <span className="italic text-navy-800">Nesma Mohamed Abdellatif</span>.
            </h1>
            <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.12em] text-navy-800/80">{profile.title}</p>
            <div className="mt-7 max-w-2xl space-y-4 text-[16px] leading-[1.75] text-ink/80">
              {profile.heroIntro.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-navy-800"
              >
                Explore My Projects
                <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={profile.cvPath}
                download
                className="inline-flex items-center gap-2 rounded-full border border-navy-900/25 px-6 py-3 text-sm font-medium transition-colors hover:border-navy-900/60 hover:bg-navy-900 hover:text-cream"
              >
                <IconDownload className="h-4 w-4" />
                Download My CV
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                Get In Touch
                <IconArrow className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-9 flex items-center gap-3">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
                className="rounded-full border border-line p-2.5 text-navy-800 transition-colors hover:border-navy-900/40 hover:bg-navy-900 hover:text-cream"
              >
                <IconLinkedIn className="h-[17px] w-[17px]" />
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="rounded-full border border-line p-2.5 text-navy-800 transition-colors hover:border-navy-900/40 hover:bg-navy-900 hover:text-cream"
              >
                <IconGitHub className="h-[17px] w-[17px]" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <aside className="rounded-2xl bg-navy-900 p-7 text-cream/85 shadow-[0_30px_60px_-40px_rgba(10,26,47,0.75)]">
              <p className="font-mono text-[11px] uppercase tracking-kicker text-mist">At a glance</p>
              <dl className="mt-6 space-y-5">
                {rows.map((row) => (
                  <div key={row.label}>
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mist/70">{row.label}</dt>
                    <dd className="mt-1.5 text-[14px] leading-relaxed text-cream/90">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- about */

function About() {
  return (
    <section id="about" className="border-b border-line">
      <div className="mx-auto max-w-shell px-6 py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.34fr_0.66fr] lg:gap-16">
          <Reveal>
            <SectionHead number="01" title="About" />
          </Reveal>
          <Reveal delay={80}>
            <div className="space-y-5 text-[16.5px] leading-[1.78] text-ink/85">
              {about.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
              <div className="pt-2">
                <a
                  href={profile.cvPath}
                  download
                  className="inline-flex items-center gap-2 border-b border-navy-900/25 pb-1 text-sm font-medium transition-colors hover:border-navy-900"
                >
                  <IconDownload className="h-4 w-4" />
                  Download my CV
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- skills */

function Skills() {
  return (
    <section id="skills" className="border-b border-line bg-sand/40">
      <div className="mx-auto max-w-shell px-6 py-20 lg:py-28">
        <Reveal>
          <SectionHead number="02" title="Technical skills" lead={skillsNote} />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skills.map((group, index) => (
            <Reveal key={group.title} delay={index * 60}>
              <div className="h-full rounded-2xl border border-line bg-cream p-6">
                <h3 className="font-display text-xl">{group.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-navy-900/12 bg-white/60 px-3.5 py-1.5 text-[13px] text-ink/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- projects */

function ProjectVisual({ monogram, comingSoon, className = '' }: { monogram: string; comingSoon?: boolean; className?: string }) {
  return (
    <div
      className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-line bg-navy-900 ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(248,245,238,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,245,238,0.5) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_20%_10%,rgba(127,168,201,0.35),transparent_55%)]" />
      <span className="relative font-display text-[clamp(2.4rem,6vw,3.6rem)] italic tracking-tight text-cream/85">
        {monogram}
      </span>
      {comingSoon ? (
        <span className="absolute bottom-4 left-4 rounded-full border border-cream/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/70">
          In progress
        </span>
      ) : null}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="border-b border-line">
      <div className="mx-auto max-w-shell px-6 py-20 lg:py-28">
        <Reveal>
          <SectionHead
            number="03"
            title="Featured projects"
            lead="Three projects so far: one finished course project, one hackathon concept, and one still being built. New work gets added here as it happens."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 60}
              className={project.featured ? 'md:col-span-2' : undefined}
            >
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-cream transition duration-300 hover:-translate-y-1 hover:border-navy-900/25 hover:shadow-[0_24px_50px_-34px_rgba(10,26,47,0.55)] ${
                  project.featured ? 'lg:grid lg:grid-cols-2 lg:items-stretch' : ''
                }`}
              >
                <ProjectVisual
                  monogram={project.monogram}
                  comingSoon={project.comingSoon}
                  className={project.featured ? 'lg:aspect-auto lg:h-full lg:min-h-[340px] lg:border-b-0 lg:border-r' : ''}
                />
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-muted">{project.index}</span>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                        project.comingSoon ? 'bg-navy-900/8 text-navy-800' : 'bg-mist/30 text-navy-800'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[clamp(1.35rem,2.4vw,1.7rem)] leading-tight">{project.title}</h3>
                  <p className="mt-1.5 text-[13px] text-muted">{project.tagline}</p>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-ink/80">{project.description}</p>
                  {project.detail ? (
                    <p className="mt-3 text-[14.5px] leading-relaxed text-ink/70">{project.detail}</p>
                  ) : null}

                  {project.stack.length > 0 ? (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <li key={item} className="rounded-full border border-navy-900/12 px-3 py-1 text-[12px] text-ink/70">
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="mt-auto pt-6">
                    {project.links.length > 0 ? (
                      <div className="flex flex-col gap-2.5">
                        {project.links.map((link) =>
                          link.href ? (
                            <div key={link.label} className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                              <a
                                href={link.href}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="inline-flex w-fit items-center gap-1.5 border-b border-navy-900/20 pb-0.5 text-[13.5px] font-medium transition-colors hover:border-navy-900"
                              >
                                {link.label}
                                <IconArrow className="h-3.5 w-3.5" />
                              </a>
                              {link.note ? <span className="text-[11.5px] text-muted">{link.note}</span> : null}
                            </div>
                          ) : (
                            <div key={link.label} className="flex flex-wrap items-center gap-2">
                              <span className="text-[13.5px] text-muted">{link.label}</span>
                              <span className="rounded-full bg-navy-900/6 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                                {link.note ?? 'Coming soon'}
                              </span>
                            </div>
                          ),
                        )}
                      </div>
                    ) : (
                      <p className="text-[13px] text-muted">Repository and write-up to follow when the project is ready.</p>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ activities */

function Activities() {
  return (
    <section id="activities" className="border-b border-line bg-sand/40">
      <div className="mx-auto max-w-shell px-6 py-20 lg:py-28">
        <Reveal>
          <SectionHead
            number="04"
            title="Experience and technical activities"
            lead="Activities and learning experiences, not employment. Listed in the order they happened, most recent context first."
          />
        </Reveal>

        <ol className="mt-12 space-y-0">
          {activities.map((activity, index) => (
            <Reveal key={activity.title} delay={index * 50}>
              <li className="grid gap-4 border-t border-line py-7 sm:grid-cols-[0.32fr_0.68fr] sm:gap-10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{activity.org}</p>
                  {activity.role ? <p className="mt-1.5 text-[12.5px] text-muted/80">{activity.role}</p> : null}
                </div>
                <div>
                  <h3 className="font-display text-xl leading-snug">{activity.title}</h3>
                  <ul className="mt-3 space-y-1.5 text-[14.5px] leading-relaxed text-ink/75">
                    {activity.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-navy-800/40" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- achievements */

function Achievements() {
  return (
    <section id="achievements" className="border-b border-line">
      <div className="mx-auto max-w-shell px-6 py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.34fr_0.66fr] lg:gap-16">
          <Reveal>
            <SectionHead number="05" title="Achievements and certifications" />
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-2xl text-[15px] leading-relaxed text-muted">{achievementsNote}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {achievements.map((item) => (
                <div key={item.title} className="rounded-xl border border-dashed border-line bg-white/40 p-5">
                  <p className="text-[14px] font-medium">{item.title}</p>
                  <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">{item.status}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- education */

function Education() {
  return (
    <section id="education" className="border-b border-line bg-sand/40">
      <div className="mx-auto max-w-shell px-6 py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.34fr_0.66fr] lg:gap-16">
          <Reveal>
            <SectionHead number="06" title="Education" />
          </Reveal>
          <Reveal delay={80}>
            <div className="relative border-l border-line pl-7">
              <span aria-hidden="true" className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-navy-900" />
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{education.level}</p>
              <h3 className="mt-2 font-display text-2xl">{education.institution}</h3>
              <p className="mt-1 text-[14.5px] text-ink/75">
                {education.degree} · {education.place}
              </p>
              <ul className="mt-4 space-y-1.5 text-[14.5px] leading-relaxed text-ink/70">
                {education.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-navy-800/40" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- interests */

function Interests() {
  return (
    <section id="interests" className="border-b border-line">
      <div className="mx-auto max-w-shell px-6 py-20 lg:py-28">
        <Reveal>
          <SectionHead number="07" title="Areas of interest" lead={interestsNote} />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((interest, index) => (
            <Reveal key={interest.title} delay={index * 40}>
              <div className="group h-full rounded-xl border border-line bg-cream p-5 transition-colors hover:border-navy-900/25 hover:bg-white/70">
                <p className="font-mono text-[10.5px] text-muted">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-display text-lg leading-snug">{interest.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{interest.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- contact */

function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${name.trim() || 'a visitor'}`);
    const body = encodeURIComponent(`${message.trim()}\n\n${name.trim() ? `From: ${name.trim()}` : ''}`);
    window.location.href = `mailto:${contact.primaryEmail}?subject=${subject}&body=${body}`;
    setPrepared(true);
  }

  return (
    <section id="contact" className="bg-navy-900 text-cream">
      <div className="mx-auto max-w-shell px-6 py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-kicker text-mist">08</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.1]">Get in touch</h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-cream/75">{contact.blurb}</p>

            <div className="mt-9 space-y-3">
              <a
                href={`mailto:${contact.primaryEmail}`}
                className="group flex items-center justify-between gap-4 rounded-xl border border-cream/15 px-5 py-4 transition-colors hover:border-cream/40 hover:bg-cream/5"
              >
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-mist/80">Personal · primary</span>
                  <span className="mt-1 block text-[15px]">{contact.primaryEmail}</span>
                </span>
                <IconArrow className="h-4 w-4 shrink-0 text-cream/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={`mailto:${contact.academicEmail}`}
                className="group flex items-center justify-between gap-4 rounded-xl border border-cream/15 px-5 py-4 transition-colors hover:border-cream/40 hover:bg-cream/5"
              >
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-mist/80">University · academic</span>
                  <span className="mt-1 block break-all text-[15px]">{contact.academicEmail}</span>
                </span>
                <IconArrow className="h-4 w-4 shrink-0 text-cream/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-[13.5px] text-cream/70">
              <a href={contact.linkedin} target="_blank" rel="noreferrer noopener" className="flex items-center gap-2 hover:text-cream">
                <IconLinkedIn className="h-4 w-4" /> LinkedIn
              </a>
              <a href={contact.github} target="_blank" rel="noreferrer noopener" className="flex items-center gap-2 hover:text-cream">
                <IconGitHub className="h-4 w-4" /> GitHub
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={handleSubmit} className="rounded-2xl border border-cream/15 bg-cream/5 p-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mist/80">Write a message</p>
              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[12.5px] text-cream/70">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                    className="mt-1.5 w-full rounded-lg border border-cream/20 bg-navy-950/40 px-3.5 py-2.5 text-[14px] text-cream placeholder:text-cream/30 focus:border-mist focus:outline-none"
                    placeholder="Name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-[12.5px] text-cream/70">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    className="mt-1.5 w-full resize-y rounded-lg border border-cream/20 bg-navy-950/40 px-3.5 py-2.5 text-[14px] text-cream placeholder:text-cream/30 focus:border-mist focus:outline-none"
                    placeholder="What would you like to talk about?"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="mt-5 w-full rounded-full bg-cream px-6 py-3 text-[14px] font-medium text-navy-900 transition-colors hover:bg-white"
              >
                Open in my email app
              </button>
              <p className="mt-3 text-[12px] leading-relaxed text-cream/50" aria-live="polite">
                {prepared
                  ? 'Your email app should be open with the message ready. If nothing happened, write to the address on the left.'
                  : 'This form has no server behind it: it opens your email app with the message written and addressed. Nothing is stored here.'}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- footer */

function Footer() {
  return (
    <footer className="bg-navy-950 text-cream/60">
      <div className="mx-auto flex max-w-shell flex-col gap-4 px-6 py-8 text-[12.5px] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {profile.fullName}</p>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-cream/40">Built with React, TypeScript and Tailwind</p>
        <a href="#top" className="underline-sweep w-fit text-cream/70 hover:text-cream">
          Back to top
        </a>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------- app */

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Activities />
        <Achievements />
        <Education />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
