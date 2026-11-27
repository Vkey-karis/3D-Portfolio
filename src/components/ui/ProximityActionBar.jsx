import React from 'react';
import { ExternalLink, Github, Download, Mail, Maximize2, Compass, ArrowRight } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { Button } from './Button';
import { CONTACT_DATA } from '../../data/contact';
import { PROJECTS } from '../../data/projects';

/**
 * Non-blocking bottom action bar shown when near a station.
 * Keeps all station info on the in-world 3D screen while offering
 * optional 1-click links (Live site, GitHub, CV, or Expand full view).
 */
export function ProximityActionBar({
  activeInteractable,
  onOpenPanel,
  reducedMotion,
}) {
  if (
    !activeInteractable ||
    activeInteractable.type === 'socials' ||
    activeInteractable.type === 'skill'
  ) {
    return null;
  }

  const { type, payload, label } = activeInteractable;

  const linkedProject =
    type === 'experience' && payload?.linkedProjectId
      ? PROJECTS.find((p) => p.id === payload.linkedProjectId)
      : null;

  return (
    <div className="pointer-events-none fixed bottom-32 left-1/2 z-20 w-[94%] max-w-2xl -translate-x-1/2 md:bottom-6">
      <GlassPanel
        reducedMotion={reducedMotion}
        className="pointer-events-auto flex flex-wrap items-center justify-between gap-3 px-4 py-2.5"
      >
        <div className="min-w-0">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8F169]">
            Viewing On Screen
          </span>
          <p className="truncate text-xs font-medium text-[#E9E6DF] md:text-sm">
            {label}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {type === 'project' && payload?.liveUrl && (
            <a href={payload.liveUrl} target="_blank" rel="noopener noreferrer">
              <Button size="sm">
                <span>{payload.liveButtonLabel || 'Visit Live'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
          )}

          {type === 'project' && payload?.githubUrl && (
            <a href={payload.githubUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="sm">
                <Github className="h-3.5 w-3.5" />
                <span>Code</span>
              </Button>
            </a>
          )}

          {linkedProject && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onOpenPanel({ type: 'project', payload: linkedProject })}
            >
              <span>{linkedProject.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          )}

          {type === 'contact' && (
            <>
              <a href={CONTACT_DATA.cvPath} download={CONTACT_DATA.cvFileName}>
                <Button size="sm">
                  <Download className="h-3.5 w-3.5" />
                  <span>CV</span>
                </Button>
              </a>
              <a href={`mailto:${CONTACT_DATA.email}`}>
                <Button variant="secondary" size="sm">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email</span>
                </Button>
              </a>
            </>
          )}

          {type === 'hub' ? (
            <Button size="sm" onClick={() => onOpenPanel({ type: 'map' })}>
              <Compass className="h-3.5 w-3.5" />
              <span>Island Map</span>
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onOpenPanel({ type, payload })}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Full Details</span>
            </Button>
          )}
        </div>
      </GlassPanel>
    </div>
  );
}
