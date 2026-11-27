import React from 'react';
import { X, GraduationCap, Award, Globe } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { Button } from './Button';
import { EDUCATION_DATA } from '../../data/education';
import { useFocusTrap } from '../../hooks/useFocusTrap';

export function EducationPanel({ onClose, reducedMotion }) {
  const trapRef = useFocusTrap(true);
  return (
    <div
      ref={trapRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edu-panel-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <GlassPanel
        enableRefraction
        reducedMotion={reducedMotion}
        className="max-h-[88vh] w-full max-w-3xl overflow-y-auto p-6 md:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E9E6DF]/12 pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C8F169]">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Career Ridge // Academic Archive</span>
            </div>
            <h2 id="edu-panel-title" className="mt-1 font-display text-2xl font-bold md:text-3xl">
              Education & Certifications
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close education panel"
            className="rounded-[4px] border border-[#E9E6DF]/18 p-2 text-[#A5B0B5] hover:border-[#C8F169] hover:text-[#E9E6DF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-6 md:grid-cols-12">
          {EDUCATION_DATA.portrait && (
            <div className="md:col-span-4">
              <div className="overflow-hidden rounded-[6px] border border-[#E9E6DF]/15 bg-[#191D20]">
                <img
                  src={EDUCATION_DATA.portrait.src}
                  alt={EDUCATION_DATA.portrait.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="border-t border-[#E9E6DF]/10 px-3 py-2 font-mono text-[11px] text-[#A5B0B5]">
                  {EDUCATION_DATA.portrait.caption}
                </div>
              </div>
            </div>
          )}

          <div className="space-y-5 md:col-span-8">
            <div className="grid gap-3 sm:grid-cols-2">
              {EDUCATION_DATA.degrees.map((deg) => (
                <div
                  key={deg.id}
                  className="rounded-[4px] border border-[#E9E6DF]/12 bg-[#191D20] p-4"
                >
                  <span className="font-mono text-xs text-[#C8F169]">{deg.year}</span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#E9E6DF]">
                    {deg.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#A5B0B5]">{deg.institution}</p>
                  <p className="mt-2 font-mono text-xs text-[#E9E6DF]/80">{deg.classification}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A5B0B5]">
                <Award className="h-3.5 w-3.5 text-[#C8F169]" />
                <span>Certifications & Training</span>
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {EDUCATION_DATA.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="rounded-[4px] border border-[#E9E6DF]/14 bg-[#191D20] px-3 py-1.5 text-xs text-[#E9E6DF]"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A5B0B5]">
                <Globe className="h-3.5 w-3.5 text-[#C8F169]" />
                <span>Languages</span>
              </h3>
              <div className="mt-2 flex gap-3">
                {EDUCATION_DATA.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-[4px] border border-[#E9E6DF]/14 bg-[#191D20] px-3 py-1 font-mono text-xs text-[#E9E6DF]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E9E6DF]/12 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Return to World
          </Button>
        </div>
      </GlassPanel>
    </div>
  );
}
