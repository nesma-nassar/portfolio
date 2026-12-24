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
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM2.4 9.4h5.16V21H2.4V9.4Zm7.7 0h4.95v1.58h.07c.69-1.24 2.37-1.9 4.06-1.9 4.34 0 5.14 2.68 5.14 6.17V21h-5.15v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21H10.1V9.4Z" />
    </svg>
  );
}

function IconGitHub(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.88 1.52 2.31 1.08 2.87.82.09-.64.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.4 9.4 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function IconArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function IconDownload(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 4v11m0 0 4-4m-4 4-4-4M5 20h14" />
    </svg>
  );
}

function IconMail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function IconMenu({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" className="h-5 w-5">
      {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

/* Decorative cluster: waveform, helix, brackets, nodes. Hand-drawn feel. */
function HeroDoodle() {
  return (
    <svg viewBox="0 0 480 420" className="h-auto w-full max-w-[440px]" fill="none" aria-hidden="true">
      <g stroke="#F7F4FC" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="26" y="46" width="196" height="132" rx="16" transform="rotate(-6 26 46)" />
        <path d="M54 128c10-42 20 42 30 0s20-62 30 0 20 30 30 0 20-52 30 0" />
        <path d="M52 74h44" />
        <path d="M226 40c-22 30 22 46 0 76s22 46 0 76" />
        <path d="M296 40c22 30-22 46 0 76s-22 46 0 76" />
        <path d="M226 78h70M226 154h70" />
        <path d="M60 258 44 274l16 16M104 258l16 16-16 16M82 256v40" />
        <circle cx="372" cy="268" r="46" />
        <path d="M372 222c-20 16-20 76 0 92M372 222c20 16 20 76 0 92M326 268h92" />
        <path d="M372 314v22" />
        <path d="M150 330h74M187 294v72" />
        <path d="M300 120l24 24M324 120l-24 24" />
      </g>
      <g fill="#FF8A5C">
        <circle cx="424" cy="96" r="9" />
        <circle cx="252" cy="352" r="7" />
        <circle cx="112" cy="196" r="6" />
        <path d="M430 344l7 19 19 7-19 7-7 19-7-19-19-7 19-7z" />
        <path d="M60 20l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" />
      </g>
      <g fill="#3E2562" stroke="#F7F4FC" strokeWidth="2.6">
        <circle cx="436" cy="196" r="17" />
      </g>
      <path d="M436 187v18M427 196h18" stroke="#F7F4FC" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/* -------------------------------------------------------------- utilities */

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            io.unobserve(el);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function SectionTitle({ children, lead, tone = 'dark' }: { children: ReactNode; lead?: string; tone?: 'dark' | 'light' }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2 className={`title ${tone === 'light' ? 'text-paper' : 'text-plum-900'}`}>
        <span className="brush">{children}</span>
      </h2>
      {lead ? (
        <p className={`mx-auto mt-5 max-w-xl text-[14.5px] leading-relaxed ${tone === 'light' ? 'text-paper/70' : 'text-muted'}`}>{lead}</p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------- nav */

function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b-2 border-plum-950 bg-plum-900 text-paper">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="Back to top">
          <span className="grid h-9 w-9 place-items-center rounded-lg border-2 border-paper bg-apricot font-display text-[15px] font-extrabold text-plum-900">N</span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight sm:block">Nesma Abdellatif</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Sections">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="text-[13.5px] font-medium text-paper/75 transition-colors hover:text-paper">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-lg border-2 border-paper bg-apricot px-4 py-2 text-[13px] font-bold text-plum-900 transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Get in touch
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-lg border-2 border-paper/60 text-paper md:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <IconMenu open={open} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-paper/15 md:hidden">
          <nav className="shell grid gap-1 py-4" aria-label="Sections">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-[15px] font-medium text-paper/85 hover:bg-paper/10"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

/* ------------------------------------------------------------------ hero */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-plum-700 text-paper">
      <div className="shell grid gap-10 py-12 sm:py-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-8 lg:py-20">
        <div>
          <Reveal>
            <p className="eyebrow text-apricot">Computer science · Innovation University, Egypt</p>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="mt-5 font-display font-extrabold uppercase leading-[0.9] tracking-[-0.03em]">
              <span className="block text-[clamp(1.35rem,2.6vw,1.9rem)] tracking-[0.02em] text-paper/70">Hello, I’m</span>
              <span className="mt-1 block text-[clamp(2.5rem,6.6vw,5rem)]">Nesma Mohamed Abdellatif</span>
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 inline-flex max-w-full rounded-full border-2 border-paper/60 px-4 py-2 text-[10.5px] font-bold uppercase leading-tight tracking-[0.16em] text-paper sm:text-[11px]">
              Computer Science Student | Aspiring Software Developer
            </p>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.65] text-paper/75">{profile.heroIntro[0]}</p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn btn-primary">
                Explore My Projects
                <IconArrow className="h-4 w-4" />
              </a>
              <a href={profile.cvPath} download className="btn btn-light">
                <IconDownload className="h-4 w-4" />
                Download My CV
              </a>
              <a href="#contact" className="btn border-paper/60 bg-transparent text-paper shadow-[3px_4px_0_0_#1B0F2E] hover:bg-paper/10 hover:shadow-[6px_7px_0_0_#1B0F2E]">
                Get in touch
              </a>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
                className="grid h-10 w-10 place-items-center rounded-full border-2 border-paper/50 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-plum-900"
              >
                <IconLinkedIn className="h-4 w-4" />
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="grid h-10 w-10 place-items-center rounded-full border-2 border-paper/50 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-plum-900"
              >
                <IconGitHub className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160} className="justify-self-center sm:justify-self-end">
          <div className="relative w-[210px] sm:w-[240px] lg:w-[clamp(250px,24vw,300px)]">
            <div className="-rotate-2 overflow-hidden rounded-2xl border-2 border-plum-950 bg-paper shadow-deepLg">
              <img
                src="portrait.jpg"
                alt="Nesma Mohamed Abdellatif"
                width={800}
                height={1000}
                className="block w-full"
              />
            </div>
            <span className="absolute -left-3 top-5 -rotate-6 rounded-full border-2 border-plum-950 bg-paper px-3 py-1.5 text-[11px] font-bold text-plum-900 shadow-deepSm">
              Still learning
            </span>
            <span className="absolute -bottom-3 right-1 rotate-3 rounded-full border-2 border-plum-950 bg-apricot px-3 py-1.5 text-[11px] font-bold text-plum-900 shadow-deepSm">
              Building things
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- about */

const GLANCE = [
  { label: 'University', value: 'Innovation University (IU), Egypt' },
  { label: 'Studying', value: 'BSc Computer Science, second year' },
  { label: 'Open to', value: 'International internships, scholarships, research, hackathon teams' },
];

function About() {
  return (
    <section id="about" className="sec">
      <div className="shell">
        <Reveal>
          <SectionTitle lead="A second-year Computer Science student, still early, and open about it.">About</SectionTitle>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.18fr_0.82fr] lg:items-start">
          <Reveal delay={60}>
            <div className="card p-6 shadow-hard sm:p-8">
              <div className="space-y-4 text-[15.5px] leading-[1.72] text-ink/80">
                {about.map((paragraph, i) => (
                  <p key={paragraph.slice(0, 24)} className={i === 0 ? 'dropcap' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <a
                href={profile.cvPath}
                download
                className="mt-6 inline-flex items-center gap-2 border-b-2 border-plum-900/30 pb-0.5 text-[14px] font-bold transition-colors hover:border-plum-900"
              >
                <IconDownload className="h-4 w-4" />
                Download my CV
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <figure className="relative rounded-2xl border-2 border-plum-900 bg-plum-900 p-7 text-paper shadow-hardLg lg:-rotate-2">
              <span aria-hidden="true" className="font-serif text-[3rem] leading-none text-apricot">“</span>
              <blockquote className="-mt-3 font-serif text-[19px] italic leading-snug text-paper">{profile.mission}</blockquote>
              <figcaption className="mt-5 eyebrow text-apricot">How I work</figcaption>
            </figure>

            <div className="card mt-6 p-6">
              <p className="eyebrow text-muted">At a glance</p>
              <dl className="mt-4 grid gap-4">
                {GLANCE.map((row) => (
                  <div key={row.label}>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{row.label}</dt>
                    <dd className="mt-1 text-[14px] font-medium leading-snug text-plum-900">{row.value}</dd>
                  </div>
                ))}
              </dl>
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
    <section id="skills" className="sec bg-lilac">
      <div className="shell">
        <Reveal>
          <SectionTitle lead={skillsNote}>Technical skills</SectionTitle>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 60}>
              <div className="card h-full p-6 shadow-hard">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-[20px] font-extrabold leading-tight text-plum-900">{group.title}</h3>
                  <span className="eyebrow text-muted">0{i + 1}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="chip chip-soft normal-case tracking-normal">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- cut band */

const BAND_CHIPS = ['Software development', 'Artificial intelligence', 'Data science', 'Bioinformatics', 'LLMs', 'Social impact'];

function CutBand() {
  return (
    <section className="relative overflow-hidden bg-plum-700 py-14 text-paper sm:py-16">
      <div className="shell grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="eyebrow text-apricot">What I keep coming back to</p>
          <p className="mt-3 font-serif text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold italic leading-[1.05] text-paper">
            Curious by default.
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-paper/70">
            Six directions I want to know properly, not six things I claim. The list changes as the work does.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {BAND_CHIPS.map((chip, i) => (
              <span
                key={chip}
                className={`inline-flex items-center rounded-full border-2 border-plum-950 px-4 py-2 text-[13px] font-bold shadow-deepSm ${
                  i % 3 === 0 ? 'bg-paper text-plum-900' : i % 3 === 1 ? 'bg-apricot text-plum-900' : 'bg-plum-700 text-paper'
                }`}
                style={{ transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (1.2 + i * 0.3)}deg)` }}
              >
                {chip}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- projects */

function ProjectArt({ id }: { id: string }) {
  if (id === 'audio-signal-analysis') {
    return (
      <svg viewBox="0 0 320 200" className="h-auto w-full max-w-[280px]" fill="none" aria-hidden="true">
        <g stroke="#FF8A5C" strokeWidth="2.4" strokeLinecap="round">
          <path d="M16 100c14-56 28 56 42 0s28-80 42 0 28 40 42 0 28-64 42 0 28 30 42 0" opacity="0.95" />
          <path d="M16 132c14-30 28 30 42 0s28-44 42 0 28 22 42 0 28-34 42 0 28 16 42 0" opacity="0.45" />
          <path d="M16 68c14-22 28 22 42 0s28-30 42 0 28 16 42 0 28-24 42 0 28 12 42 0" opacity="0.3" />
        </g>
        <g fill="#F7F4FC">
          <circle cx="58" cy="100" r="4" /><circle cx="142" cy="100" r="4" /><circle cx="226" cy="100" r="4" />
        </g>
        <g stroke="#F7F4FC" strokeWidth="2" opacity="0.6">
          <path d="M16 170h288" strokeDasharray="4 8" />
        </g>
      </svg>
    );
  }
  if (id === 'earth-listens') {
    return (
      <svg viewBox="0 0 320 200" className="h-auto w-full max-w-[280px]" fill="none" aria-hidden="true">
        <g stroke="#FF8A5C" strokeWidth="2.4" strokeLinecap="round">
          <circle cx="112" cy="100" r="46" />
          <path d="M66 100h92M112 54c-20 18-20 74 0 92M112 54c20 18 20 74 0 92" opacity="0.7" />
          <path d="M182 78c14 12 14 32 0 44" opacity="0.85" />
          <path d="M202 62c24 20 24 56 0 76" opacity="0.6" />
          <path d="M222 46c34 28 34 80 0 108" opacity="0.35" />
        </g>
        <g fill="#F7F4FC">
          <circle cx="96" cy="86" r="4" /><circle cx="126" cy="112" r="3" /><circle cx="112" cy="100" r="2.5" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 200" className="h-auto w-full max-w-[280px]" fill="none" aria-hidden="true">
      <g stroke="#FF8A5C" strokeWidth="2.4" strokeLinecap="round">
        <path d="M112 18c-34 26 34 44 0 70s34 44 0 70 34 24 0 24" />
        <path d="M208 18c34 26-34 44 0 70s-34 44 0 70-34 24 0 24" />
        <path d="M118 40h84M110 70h92M118 100h84M110 130h92M118 160h84" opacity="0.6" />
      </g>
      <g fill="#F7F4FC">
        <circle cx="160" cy="100" r="5" />
      </g>
    </svg>
  );
}

function ProjectVisual({ project, className = '' }: { project: (typeof projects)[number]; className?: string }) {
  return (
    <div
      className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b-2 border-plum-900 bg-plum-900 px-8 ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-[0.32]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(247,244,252,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,244,252,0.18) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,138,92,0.20),transparent_62%)]" />
      <div className="relative w-full">
        <ProjectArt id={project.id} />
      </div>
      <span className="absolute left-3 top-3 rounded-full border-2 border-paper/40 px-2.5 py-1 font-display text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-paper/85">
        {project.monogram}
      </span>
      <span className="absolute right-3 top-3 rotate-2 rounded-full border-2 border-plum-950 bg-paper px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-plum-900 shadow-deepSm">
        {project.status}
      </span>
      {project.comingSoon ? (
        <span className="absolute bottom-3 left-3 rounded-full border-2 border-paper/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-paper/80">
          In progress
        </span>
      ) : null}
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const featured = Boolean(project.featured);
  return (
    <article
      className={`card flex h-full flex-col overflow-hidden shadow-hard transition-transform duration-200 hover:-translate-y-1 hover:shadow-hardLg ${
        featured ? 'lg:grid lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch' : ''
      }`}
    >
      <ProjectVisual
        project={project}
        className={featured ? 'lg:aspect-auto lg:h-full lg:min-h-[340px] lg:border-b-0 lg:border-r-2' : ''}
      />

      <div className="flex flex-1 flex-col">
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <span className="chip w-fit bg-apricot">{project.index}</span>
          <h3 className="mt-3 font-serif text-[clamp(1.3rem,2vw,1.6rem)] font-extrabold leading-tight text-plum-900">{project.title}</h3>
          <p className="mt-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-muted">{project.tagline}</p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-ink/75">{project.description}</p>
          {project.detail ? <p className="mt-3 text-[14.5px] leading-relaxed text-ink/75">{project.detail}</p> : null}

          {project.stack.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span key={item} className="chip chip-soft normal-case tracking-normal">
                  {item}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t-2 border-plum-900/15 px-6 py-4">
          {project.links.length ? (
            project.links.map((link) =>
              link.href ? (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer noopener" className="link-pill">
                  {link.label}
                  <IconArrow className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span key={link.label} className="chip chip-soft normal-case tracking-normal">
                  {link.label}: {link.note ?? 'coming soon'}
                </span>
              ),
            )
          ) : (
            <span className="text-[13px] text-muted">Repository and write-up to follow when the project is ready.</span>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <section id="projects" className="sec">
      <div className="shell">
        <Reveal>
          <SectionTitle lead="Three projects so far: one finished course project, one hackathon concept, and one still being built.">
            Featured projects
          </SectionTitle>
        </Reveal>

        {featured ? (
          <Reveal delay={60} className="mt-12">
            <ProjectCard project={featured} />
          </Reveal>
        ) : null}

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.id} delay={80 + i * 60}>
              <ProjectCard project={project} />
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
    <section id="activities" className="sec bg-lilac">
      <div className="shell">
        <Reveal>
          <SectionTitle lead="Activities and learning experiences, not employment. Most recent context first.">
            Experience &amp; activities
          </SectionTitle>
        </Reveal>

        <div className="mt-12 grid gap-5">
          {activities.map((item, i) => (
            <Reveal key={item.title} delay={i * 50}>
              <article
                className={`card grid gap-4 p-6 shadow-hard sm:items-start sm:p-7 ${
                  item.image ? 'sm:grid-cols-[0.26fr_0.40fr_0.34fr]' : 'sm:grid-cols-[0.34fr_0.66fr]'
                }`}
              >
                <div>
                  <p className="eyebrow text-muted">{item.role}</p>
                  {item.date && (
                    <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-plum-700">{item.date}</p>
                  )}
                  <p className="mt-2 font-serif text-[17px] font-extrabold leading-tight text-plum-900">{item.org}</p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-bold uppercase tracking-[0.01em] text-plum-900">{item.title}</h3>
                  <ul className="mt-3 space-y-1.5 text-[14.5px] leading-relaxed text-ink/75">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-apricot ring-1 ring-plum-900/40" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {item.image && (
                  <div className="overflow-hidden rounded-xl border-2 border-plum-950 shadow-hardSm">
                    <img src={item.image} alt={item.imageAlt ?? item.title} className="block w-full" />
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- achievements */

function Achievements() {
  return (
    <section id="achievements" className="sec">
      <div className="shell">
        <Reveal>
          <SectionTitle lead={achievementsNote}>Achievements</SectionTitle>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, i) => (
            <Reveal key={item.title} delay={i * 50}>
              <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border-2 border-dashed border-plum-900/45 bg-white p-5">
                <h3 className="font-serif text-[16.5px] font-extrabold leading-tight text-plum-900">{item.title}</h3>
                <span className="chip chip-soft w-fit normal-case tracking-normal">{item.status}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- education */

function Education() {
  return (
    <section id="education" className="sec bg-lilac">
      <div className="shell">
        <Reveal>
          <SectionTitle lead="No graduation date and no GPA on this page: both are still ahead.">Education</SectionTitle>
        </Reveal>

        <Reveal delay={60}>
          <div className="card mx-auto mt-12 grid max-w-4xl gap-6 p-6 shadow-hard sm:p-8 md:grid-cols-[0.42fr_0.58fr] md:items-start">
            <div>
              <span className="inline-flex -rotate-3 items-center rounded-xl border-2 border-plum-900 bg-apricot px-3 py-2 font-display text-[12px] font-extrabold uppercase leading-tight tracking-[0.08em] text-plum-900 shadow-hardSm">
                {education.level}
              </span>
              <p className="mt-5 eyebrow text-muted">Institution</p>
              <h3 className="mt-2 font-serif text-[22px] font-extrabold leading-tight text-plum-900">{education.institution}</h3>
              <p className="mt-1 text-[14px] text-ink/70">{education.place}</p>
            </div>
            <div>
              <p className="eyebrow text-muted">Degree</p>
              <p className="mt-2 font-display text-[16px] font-bold uppercase tracking-[0.02em] text-plum-900">{education.degree}</p>
              <ul className="mt-4 space-y-2 text-[14.5px] leading-relaxed text-ink/75">
                {education.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-apricot ring-1 ring-plum-900/40" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- interests */

function Interests() {
  return (
    <section id="interests" className="sec">
      <div className="shell">
        <Reveal>
          <SectionTitle lead={interestsNote}>Areas of interest</SectionTitle>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((interest, i) => (
            <Reveal key={interest.title} delay={i * 40}>
              <div className="card h-full p-5 shadow-hardSm transition-transform duration-200 hover:-translate-y-1">
                <span className="eyebrow text-muted">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 font-serif text-[18px] font-extrabold leading-tight text-plum-900">{interest.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/70">{interest.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- contact */

const CONTACT_ROWS = [
  { label: 'LinkedIn', value: 'Nesma Nassar', href: contact.linkedin, icon: <IconLinkedIn className="h-4 w-4" />, external: true },
  { label: 'GitHub', value: 'nesma-nassar', href: contact.github, icon: <IconGitHub className="h-4 w-4" />, external: true },
  { label: 'Personal · primary', value: contact.primaryEmail, href: `mailto:${contact.primaryEmail}`, icon: <IconMail className="h-4 w-4" />, external: false },
  { label: 'University · academic', value: contact.academicEmail, href: `mailto:${contact.academicEmail}`, icon: <IconMail className="h-4 w-4" />, external: false },
];

function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = name ? `Hello from ${name}` : 'Hello from your portfolio';
    const body = message || '';
    window.location.href = `mailto:${contact.primaryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-plum-700 py-16 text-paper sm:py-20">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_0.92fr] lg:items-start">
        <div>
          <Reveal>
            <p className="eyebrow text-apricot">Contact</p>
            <h2 className="mt-3 font-serif text-[clamp(2.1rem,4.6vw,3.3rem)] font-extrabold leading-[1.02] text-paper">
              Get in touch
            </h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-paper/70">{contact.blurb}</p>
          </Reveal>

          <div className="mt-8 grid gap-3">
            {CONTACT_ROWS.map((row, i) => (
              <Reveal key={row.label} delay={i * 50}>
                <a
                  href={row.href}
                  {...(row.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                  className="group flex items-center gap-3 rounded-xl border-2 border-plum-950 bg-paper px-3.5 py-3 text-plum-900 shadow-deepSm transition-transform hover:-translate-y-0.5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border-2 border-plum-900 bg-apricot">{row.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{row.label}</span>
                    <span className="mt-0.5 block truncate text-[14px] font-semibold">{row.value}</span>
                  </span>
                  <IconArrow className="h-4 w-4 shrink-0 text-plum-900/40 transition-transform group-hover:-translate-y-0.5 group-hover:text-plum-900" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120}>
          <form onSubmit={onSubmit} className="rounded-2xl border-2 border-plum-950 bg-paper p-6 text-plum-900 shadow-deep">
            <p className="eyebrow text-muted">Write a message</p>
            <div className="mt-5 grid gap-4">
              <label className="block">
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted">Your name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  className="mt-1.5 w-full rounded-lg border-2 border-plum-900/25 bg-white px-3 py-2.5 text-[14.5px] outline-none transition-colors placeholder:text-muted/60 focus:border-plum-900"
                />
              </label>
              <label className="block">
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-muted">Message</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  placeholder="What would you like to talk about?"
                  className="mt-1.5 w-full resize-y rounded-lg border-2 border-plum-900/25 bg-white px-3 py-2.5 text-[14.5px] outline-none transition-colors placeholder:text-muted/60 focus:border-plum-900"
                />
              </label>
              <button type="submit" className="btn btn-primary w-full">
                Open in my email app
                <IconArrow className="h-4 w-4" />
              </button>
              <p className="text-[12.5px] leading-relaxed text-muted">
                This form has no server behind it: it opens your email app with the message written and addressed. Nothing is stored here.
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- footer */

function Footer() {
  return (
    <footer className="bg-paper">
      <div className="shell flex flex-col gap-3 border-t-2 border-dashed border-plum-900/25 py-7 text-[12.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Nesma Mohamed Abdellatif</p>
        <div className="flex items-center gap-4">
          <p className="uppercase tracking-[0.14em]">Built with React, TypeScript and Tailwind</p>
          <a href="#top" className="font-bold text-plum-900 underline underline-offset-4">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------- app */

export default function App() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-paper focus:px-4 focus:py-2 focus:text-plum-900"
      >
        Skip to content
      </a>
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <CutBand />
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
