import React from 'react';
import { X, Briefcase, ArrowRight, Calendar, Layers, CheckCircle2, Clock } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { Button } from './Button';
import { PROJECTS } from '../../data/projects';
import { EXPERIENCES } from '../../data/experience';
import { useFocusTrap } from '../../hooks/useFocusTrap';

export function ExperiencePanel({
  experience,
  onClose,
  onOpenProject,
  onSelectExperience,
  reducedMotion,
}) {
  const trapRef = useFocusTrap(Boolean(experience));
  if (!experience) return null;

  const linkedProject = experience.linkedProjectId
    ? PROJECTS.find((p) => p.id === experience.linkedProjectId)
    : null;

  const currentIdx = EXPERIENCES.findIndex((e) => e.id === experience.id);

  return (
    <div
      ref={trapRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="exp-panel-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/55 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <GlassPanel
        enableRefraction
        reducedMotion={reducedMotion}
        className="max-h-[86vh] w-full max-w-2xl overflow-y-auto p-6 md:p-8"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E9E6DF]/12 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8F169]">
              <Briefcase className="h-3.5 w-3.5" />
              <span>Career Ridge · Pod {currentIdx >= 0 ? currentIdx + 1 : 1} of {EXPERIENCES.length}</span>
            </div>
            <h2
              id="exp-panel-title"
              className="mt-1.5 font-display text-2xl font-bold text-[#E9E6DF] md:text-3xl"
            >
              {experience.company}
            </h2>
            {experience.position && (
              <p className="mt-0.5 text-sm font-medium text-[#A5B0B5]">{experience.position}</p>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close experience panel"
            className="rounded-[4px] border border-[#E9E6DF]/18 p-2 text-[#A5B0B5] transition-colors hover:border-[#C8F169] hover:text-[#E9E6DF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Metadata Cards */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="rounded-[4px] border border-[#E9E6DF]/10 bg-[#191D20]/80 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5B0B5]">
              <Calendar className="h-3 w-3 text-[#C8F169]" />
              <span>Timeline</span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#E9E6DF]">
              {experience.dates || (experience.isPendingDetails ? 'Upcoming / Pending' : 'Internship')}
            </p>
          </div>

          <div className="rounded-[4px] border border-[#E9E6DF]/10 bg-[#191D20]/80 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5B0B5]">
              <Layers className="h-3 w-3 text-[#58d4f0]" />
              <span>Role Focus</span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#E9E6DF]">
              {experience.position || 'Details Pending'}
            </p>
          </div>

          <div className="rounded-[4px] border border-[#E9E6DF]/10 bg-[#191D20]/80 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5B0B5]">
              {experience.isPendingDetails ? (
                <Clock className="h-3 w-3 text-[#e88b2e]" />
              ) : (
                <CheckCircle2 className="h-3 w-3 text-[#C8F169]" />
              )}
              <span>Status</span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#E9E6DF]">
              {experience.isPendingDetails
                ? 'Details Coming Soon'
                : `${experience.responsibilities?.length || 0} Core Deliverables`}
            </p>
          </div>
        </div>

        {/* Body Content */}
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#E9E6DF]/90">
          {experience.isPendingDetails ? (
            <div className="rounded-[4px] border border-[#E9E6DF]/12 bg-[#191D20] p-6 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#A5B0B5]">
                {experience.pendingMessage || 'Experience details coming soon'}
              </p>
            </div>
          ) : (
            <>
              {experience.summary && (
                <div className="rounded-[4px] border-l-2 border-[#C8F169] bg-[#191D20]/65 px-4 py-3 text-[#E9E6DF]">
                  {experience.summary}
                </div>
              )}

              {experience.responsibilities?.length > 0 && (
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#A5B0B5]">
                    Key Contributions &amp; Responsibilities
                  </h3>
                  <div className="mt-2.5 grid gap-2">
                    {experience.responsibilities.map((r, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 rounded-[4px] border border-[#E9E6DF]/10 bg-[#191D20]/50 px-3.5 py-2.5"
                      >
                        <span className="mt-0.5 font-mono text-[11px] font-bold text-[#C8F169]">
                          0{i + 1}
                        </span>
                        <span className="text-xs leading-relaxed text-[#E9E6DF]/90 md:text-sm">
                          {r}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Career Ridge Pod Switcher */}
        {onSelectExperience && (
          <div className="mt-5 border-t border-[#E9E6DF]/12 pt-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5B0B5]">
              Browse Career Ridge Pods
            </p>
            <div className="flex flex-wrap gap-1.5">
              {EXPERIENCES.map((exp) => {
                const isActive = exp.id === experience.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => onSelectExperience(exp)}
                    className={`rounded-[4px] border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      isActive
                        ? 'border-[#C8F169] bg-[#C8F169]/15 text-[#C8F169]'
                        : 'border-[#E9E6DF]/14 bg-[#191D20]/70 text-[#A5B0B5] hover:border-[#E9E6DF]/35 hover:text-[#E9E6DF]'
                    }`}
                  >
                    {exp.company}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E6DF]/12 pt-4">
          {linkedProject ? (
            <Button
              variant="outline"
              onClick={() => {
                onClose();
                onOpenProject?.(linkedProject);
              }}
            >
              <span>Inspect {linkedProject.shortTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <div />
          )}
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      </GlassPanel>
    </div>
  );
}
