import React from 'react';
import { ExternalLink, X, CheckCircle2, Info, Github } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { Button } from './Button';
import { useFocusTrap } from '../../hooks/useFocusTrap';

export function ProjectPanel({ project, onClose, reducedMotion }) {
  const trapRef = useFocusTrap(Boolean(project));
  if (!project) return null;

  return (
    <div
      ref={trapRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-panel-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <GlassPanel
        enableRefraction
        reducedMotion={reducedMotion}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto p-6 md:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E9E6DF]/12 pb-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C8F169]">
              {project.category}
            </span>
            <h2
              id="project-panel-title"
              className="mt-1 font-display text-2xl font-bold text-[#E9E6DF] md:text-3xl"
            >
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close project panel"
            className="rounded-[4px] border border-[#E9E6DF]/18 p-2 text-[#A5B0B5] transition-colors hover:border-[#C8F169] hover:text-[#E9E6DF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-[#E9E6DF]/90">
          <p className="text-base text-[#E9E6DF]">{project.detailedDescription}</p>

          {project.demoNote && (
            <div className="flex items-start gap-2.5 rounded-[4px] border border-[#C8F169]/30 bg-[#C8F169]/10 p-3 text-xs text-[#E9E6DF]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C8F169]" />
              <span>{project.demoNote}</span>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[4px] border border-[#E9E6DF]/10 bg-[#191D20]/80 p-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#A5B0B5]">
                Problem Solved
              </h3>
              <p className="mt-2 text-sm text-[#E9E6DF]/90">{project.problemSolved}</p>
            </div>
            <div className="rounded-[4px] border border-[#E9E6DF]/10 bg-[#191D20]/80 p-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#A5B0B5]">
                My Contribution
              </h3>
              <p className="mt-2 text-sm text-[#E9E6DF]/90">{project.myContribution}</p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#A5B0B5]">
              Technologies
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[4px] border border-[#E9E6DF]/15 bg-[#191D20] px-2.5 py-1 font-mono text-xs text-[#E9E6DF]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#A5B0B5]">
              Key Features & Achievements
            </h3>
            <ul className="mt-2.5 space-y-2">
              {project.achievements.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8F169]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E6DF]/12 pt-4">
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <Button>
                  <span>{project.liveButtonLabel || 'Visit Live Project'}</span>
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline">
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                </Button>
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <span className="font-mono text-xs text-[#A5B0B5]">
                Live public URL not attached
              </span>
            )}
          </div>
          <Button variant="secondary" onClick={onClose}>
            Return to World
          </Button>
        </div>
      </GlassPanel>
    </div>
  );
}
