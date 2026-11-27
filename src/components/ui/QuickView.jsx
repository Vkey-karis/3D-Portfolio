import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  Compass,
  CheckCircle2,
  Github,
  ArrowUpRight,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { Button } from './Button';
import { ContactPanel } from './ContactPanel';
import { ShaderBackdrop } from './ShaderBackdrop';
import { GlassPanel } from './GlassPanel';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { PORTFOLIO_CONFIG, ABOUT_DATA } from '../../data/portfolio';
import { SKILL_STATIONS } from '../../data/skills';
import { PROJECTS } from '../../data/projects';
import { EXPERIENCES } from '../../data/experience';
import { EDUCATION_DATA } from '../../data/education';
import { CONTACT_DATA } from '../../data/contact';

const NAV_TABS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

function Reveal({ children, delay = 0, reducedMotion = false, className = '' }) {
  const { ref, isVisible } = useScrollReveal({ disabled: reducedMotion });
  return (
    <div
      ref={ref}
      style={{ transitionDelay: reducedMotion ? '0ms' : `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({ index, eyebrow, title }) {
  return (
    <div className="flex flex-col gap-2 border-b border-[#E9E6DF]/12 pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C8F169]">
          {index} // {eyebrow}
        </span>
        <h2 className="mt-1.5 font-display text-4xl font-bold tracking-tight text-[#E9E6DF] md:text-5xl">
          {title}
        </h2>
      </div>
      <span className="hidden font-mono text-5xl font-bold leading-none text-[#E9E6DF]/[0.06] select-none md:block">
        {index}
      </span>
    </div>
  );
}

export function QuickView({
  initialSection = 'about',
  onReturnToWorld,
  onSelectProject,
  webglSupported = true,
  contextLost = false,
  reducedMotion = false,
}) {
  const scrollContainerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeTab, setActiveTab] = useState(
    NAV_TABS.some((t) => t.id === initialSection) ? initialSection : 'about'
  );

  useEffect(() => {
    if (initialSection && initialSection !== 'about') {
      const el = document.getElementById(`qv-${initialSection}`);
      if (el) el.scrollIntoView({ behavior: 'auto' });
    }
  }, [initialSection]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      if (max > 0) setScrollProgress(Math.min(100, Math.round((el.scrollTop / max) * 100)));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveTab(id);
    window.history.replaceState(null, '', `#quickview/${id}`);
    const el = document.getElementById(`qv-${id}`);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div
      ref={scrollContainerRef}
      className="fixed inset-0 z-40 overflow-y-auto bg-[#101315] text-[#E9E6DF]"
    >
      <ShaderBackdrop active={false} reducedMotion={reducedMotion} />

      {/* Sticky Editorial Glass Header */}
      <header className="sticky top-0 z-30 border-b border-[#E9E6DF]/12 bg-[#101315]/78 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 md:px-10">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#C8F169]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C8F169]">
              QUICK VIEW
            </span>
            <span className="hidden text-sm font-medium text-[#E9E6DF]/90 sm:inline">
              {PORTFOLIO_CONFIG.ownerName}
            </span>
          </div>

          <nav aria-label="Portfolio sections" className="flex flex-wrap items-center gap-1">
            {NAV_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`rounded-[4px] px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-[#C8F169] text-[#101315] font-semibold'
                    : 'text-[#A5B0B5] hover:bg-[#E9E6DF]/[0.06] hover:text-[#E9E6DF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={CONTACT_DATA.cvPath} download={CONTACT_DATA.cvFileName}>
              <Button variant="secondary" size="sm">
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Download CV</span>
              </Button>
            </a>
            {webglSupported && (
              <Button size="sm" onClick={onReturnToWorld}>
                <Compass className="h-3.5 w-3.5" />
                <span>3D World</span>
              </Button>
            )}
          </div>
        </div>

        {/* Scroll Progress Hairline */}
        <div className="h-[2px] w-full bg-[#E9E6DF]/5">
          <div
            className="h-full bg-[#C8F169] transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl space-y-28 px-5 py-14 md:space-y-36 md:px-10 md:py-20">
        {contextLost && (
          <div
            role="status"
            className="rounded-[4px] border border-[#C8F169]/35 bg-[#C8F169]/10 px-4 py-3 font-mono text-xs text-[#E9E6DF]"
          >
            3D graphics context was interrupted on this device — switched automatically to Quick View.
          </div>
        )}
        {/* Asymmetric Editorial Hero */}
        <section className="grid items-end gap-10 border-b border-[#E9E6DF]/12 pb-16 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-[4px] border border-[#C8F169]/30 bg-[#C8F169]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8F169]">
              <Sparkles className="h-3 w-3" />
              <span>{PORTFOLIO_CONFIG.primaryTitle} · {PORTFOLIO_CONFIG.secondaryTitle}</span>
            </div>

            <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight text-[#E9E6DF] sm:text-6xl lg:text-7xl">
              {PORTFOLIO_CONFIG.headline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#A5B0B5] md:text-lg">
              Crafting beautiful digital experiences and solving complex problems through elegant code solutions.{' '}
              {PORTFOLIO_CONFIG.supportingLine}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button size="lg" onClick={() => scrollToSection('projects')}>
                <span>Explore Selected Work</span>
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" size="lg" onClick={() => scrollToSection('contact')}>
                Contact Me
              </Button>
              <a href={CONTACT_DATA.cvPath} download={CONTACT_DATA.cvFileName}>
                <Button variant="outline" size="lg">
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </Button>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <GlassPanel
              enableRefraction
              reducedMotion={reducedMotion}
              className="border-t border-t-white/15 p-6 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between border-b border-[#E9E6DF]/10 pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A5B0B5]">
                <span>My Profile</span>
                <span className="flex items-center gap-1.5 text-[#C8F169]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8F169]" />
                  Available for Hire
                </span>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-[#E9E6DF]/8 pb-2.5">
                  <dt className="font-mono text-xs text-[#A5B0B5]">Based In</dt>
                  <dd className="flex items-center gap-1.5 font-medium text-[#E9E6DF]">
                    <MapPin className="h-3.5 w-3.5 text-[#C8F169]" />
                    {PORTFOLIO_CONFIG.location}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#E9E6DF]/8 pb-2.5">
                  <dt className="font-mono text-xs text-[#A5B0B5]">Focus</dt>
                  <dd className="text-right font-medium text-[#E9E6DF]">MERN · AI · Payments · Real-Time</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#E9E6DF]/8 pb-2.5">
                  <dt className="font-mono text-xs text-[#A5B0B5]">Degree</dt>
                  <dd className="text-right font-medium text-[#E9E6DF]">BSc Computer Science (2024)</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-xs text-[#A5B0B5]">Availability</dt>
                  <dd className="text-right text-xs text-[#C8F169]">Full-Time · Hybrid · Remote</dd>
                </div>
              </dl>
            </GlassPanel>
          </div>
        </section>

        {/* 01 // About */}
        <section id="qv-about" className="scroll-mt-24 space-y-10">
          <Reveal reducedMotion={reducedMotion}>
            <SectionHeading index="01" eyebrow="Origin House" title={ABOUT_DATA.heading} />
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal delay={60} reducedMotion={reducedMotion} className="lg:col-span-7">
              <GlassPanel
                reducedMotion={reducedMotion}
                className="h-full border-t border-t-white/15 p-7 md:p-8"
              >
                <p className="text-lg leading-relaxed text-[#E9E6DF] md:text-xl">
                  {ABOUT_DATA.summary}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#A5B0B5] md:text-base">
                  {ABOUT_DATA.extendedSummary}
                </p>
                <div className="mt-6 rounded-[4px] border border-[#C8F169]/25 bg-[#C8F169]/8 px-4 py-3 font-mono text-xs text-[#C8F169]">
                  {PORTFOLIO_CONFIG.availability}
                </div>
              </GlassPanel>
            </Reveal>

            <Reveal delay={140} reducedMotion={reducedMotion} className="lg:col-span-5">
              <GlassPanel
                reducedMotion={reducedMotion}
                className="h-full border-t border-t-white/15 p-7 md:p-8"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#A5B0B5]">
                  My Engineering Focus
                </h3>
                <ul className="mt-5 grid gap-3">
                  {ABOUT_DATA.interests.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-[4px] border border-[#E9E6DF]/10 bg-[#101315]/70 px-3.5 py-2.5 text-sm transition-colors hover:border-[#C8F169]/45"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C8F169]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassPanel>
            </Reveal>
          </div>
        </section>

        {/* 02 // Skills */}
        <section id="qv-skills" className="scroll-mt-24 space-y-10">
          <Reveal reducedMotion={reducedMotion}>
            <SectionHeading index="02" eyebrow="Tech Workshop" title="My Technical Stack" />
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_STATIONS.map((station, idx) => (
              <Reveal key={station.id} delay={idx * 70} reducedMotion={reducedMotion}>
                <GlassPanel
                  reducedMotion={reducedMotion}
                  className="group h-full border-t border-t-white/12 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8F169]/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8F169]">
                      0{idx + 1} // {station.shortTitle}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#E9E6DF]">
                    {station.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A5B0B5]">{station.subtitle}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {station.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-[4px] border border-[#E9E6DF]/12 bg-[#101315]/80 px-2.5 py-1 font-mono text-[11px] text-[#E9E6DF] transition-colors group-hover:border-[#E9E6DF]/24 hover:!border-[#C8F169] hover:text-[#C8F169]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassPanel>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 03 // Projects */}
        <section id="qv-projects" className="scroll-mt-24 space-y-10">
          <Reveal reducedMotion={reducedMotion}>
            <SectionHeading index="03" eyebrow="Project District" title="My Selected Work" />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 80} reducedMotion={reducedMotion}>
                <article className="glass-surface group flex h-full flex-col justify-between rounded-[6px] border-t border-t-white/15 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8F169]/45">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C8F169]">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-[#A5B0B5]">0{idx + 1}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold text-[#E9E6DF] transition-colors group-hover:text-[#C8F169] md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A5B0B5]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[4px] border border-[#E9E6DF]/14 bg-[#101315] px-2.5 py-0.5 font-mono text-[11px] text-[#E9E6DF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-2 text-xs leading-relaxed text-[#E9E6DF]/85">
                      {project.achievements.slice(0, 3).map((ach, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8F169]" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#E9E6DF]/10 pt-5">
                    <Button size="sm" variant="secondary" onClick={() => onSelectProject?.(project)}>
                      <span>Case Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Button>
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <Button size="sm">
                          <span>{project.liveButtonLabel || 'Visit Live'}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" variant="outline">
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </Button>
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 04 // Experience */}
        <section id="qv-experience" className="scroll-mt-24 space-y-10">
          <Reveal reducedMotion={reducedMotion}>
            <SectionHeading index="04" eyebrow="Career Ridge" title="My Professional Experience" />
          </Reveal>

          <div className="relative space-y-5 border-l border-[#E9E6DF]/15 pl-6 md:pl-8">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 65} reducedMotion={reducedMotion}>
                <div className="glass-surface relative rounded-[6px] border-t border-t-white/12 p-6 transition-all duration-300 hover:border-[#C8F169]/40">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-[#C8F169] bg-[#101315] md:-left-[39px]"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#E9E6DF]">
                        {exp.company}
                      </h3>
                      {exp.position && (
                        <p className="text-sm font-medium text-[#C8F169]">{exp.position}</p>
                      )}
                    </div>
                    {exp.dates && (
                      <span className="rounded-[4px] border border-[#E9E6DF]/12 bg-[#101315] px-2.5 py-1 font-mono text-xs text-[#A5B0B5]">
                        {exp.dates}
                      </span>
                    )}
                  </div>

                  {exp.isPendingDetails ? (
                    <p className="mt-3 font-mono text-xs text-[#A5B0B5]">
                      {exp.pendingMessage || 'Experience details coming soon'}
                    </p>
                  ) : (
                    <ul className="mt-4 space-y-2 text-sm text-[#E9E6DF]/85">
                      {exp.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8F169]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 05 // Education with Graduation Portrait */}
        <section id="qv-education" className="scroll-mt-24 space-y-10">
          <Reveal reducedMotion={reducedMotion}>
            <SectionHeading
              index="05"
              eyebrow="Academic Archive"
              title="My Education & Certifications"
            />
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-12">
            {EDUCATION_DATA.portrait && (
              <Reveal reducedMotion={reducedMotion} className="lg:col-span-4">
                <div className="glass-surface group overflow-hidden rounded-[6px] border-t border-t-white/15">
                  <div className="overflow-hidden">
                    <img
                      src={EDUCATION_DATA.portrait.src}
                      alt={EDUCATION_DATA.portrait.alt}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-[#E9E6DF]/12 px-4 py-3 font-mono text-xs text-[#A5B0B5]">
                    <span>{EDUCATION_DATA.portrait.caption}</span>
                    <span className="text-[#C8F169]">Meru University</span>
                  </div>
                </div>
              </Reveal>
            )}

            <div className="space-y-5 lg:col-span-8">
              <div className="grid gap-5 sm:grid-cols-2">
                {EDUCATION_DATA.degrees.map((deg, idx) => (
                  <Reveal key={deg.id} delay={idx * 80} reducedMotion={reducedMotion}>
                    <GlassPanel
                      reducedMotion={reducedMotion}
                      className="h-full border-t border-t-white/12 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8F169]/40"
                    >
                      <span className="font-mono text-xs text-[#C8F169]">{deg.year}</span>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-[#E9E6DF]">
                        {deg.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#A5B0B5]">{deg.institution}</p>
                      <p className="mt-3 inline-block rounded-[4px] border border-[#E9E6DF]/12 bg-[#101315] px-2.5 py-1 font-mono text-xs text-[#E9E6DF]">
                        {deg.classification}
                      </p>
                    </GlassPanel>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={140} reducedMotion={reducedMotion}>
                <GlassPanel
                  reducedMotion={reducedMotion}
                  className="flex flex-wrap gap-8 border-t border-t-white/12 p-6"
                >
                  <div className="min-w-[240px] flex-1">
                    <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#A5B0B5]">
                      Certifications & Training
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {EDUCATION_DATA.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="rounded-[4px] border border-[#E9E6DF]/14 bg-[#101315] px-3 py-1.5 text-xs text-[#E9E6DF] transition-colors hover:border-[#C8F169]/50"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#A5B0B5]">
                      Languages
                    </h3>
                    <div className="mt-3 flex gap-2">
                      {EDUCATION_DATA.languages.map((lang) => (
                        <span
                          key={lang}
                          className="rounded-[4px] border border-[#E9E6DF]/14 bg-[#101315] px-3.5 py-1.5 font-mono text-xs text-[#E9E6DF]"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassPanel>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 06 // Contact */}
        <section id="qv-contact" className="scroll-mt-24 space-y-10 pb-16">
          <Reveal reducedMotion={reducedMotion}>
            <SectionHeading index="06" eyebrow="Signal Station" title="Work With Me" />
          </Reveal>
          <Reveal delay={80} reducedMotion={reducedMotion}>
            <GlassPanel reducedMotion={reducedMotion} className="border-t border-t-white/15 p-6 md:p-8">
              <ContactPanel inline reducedMotion={reducedMotion} />
            </GlassPanel>
          </Reveal>
        </section>
      </main>
    </div>
  );
}

export default QuickView;
