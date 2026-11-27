import React from 'react';
import { ExternalLink, Mail, Phone, Linkedin, Github } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { CONTACT_DATA } from '../../data/contact';

/**
 * Automatically appears when the visitor walks near the Socials Centre,
 * presenting direct clickable social links in a clean single-row bar.
 */
export function SocialsProximityBar({ visible, reducedMotion }) {
  if (!visible) return null;

  const links = [
    {
      label: 'LinkedIn',
      href: CONTACT_DATA.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      href: CONTACT_DATA.github,
      icon: Github,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${CONTACT_DATA.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Call',
      href: `tel:${CONTACT_DATA.phone.replace(/\s+/g, '')}`,
      icon: Phone,
      external: false,
    },
  ];

  return (
    <div
      role="region"
      aria-label="My Social Links"
      className="pointer-events-none fixed bottom-32 left-1/2 z-30 w-fit max-w-[94vw] -translate-x-1/2 px-3 md:bottom-8"
    >
      <GlassPanel reducedMotion={reducedMotion} className="pointer-events-auto px-4 py-3">
        <div className="mb-2 flex items-center justify-between gap-6 border-b border-[#E9E6DF]/12 pb-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8F169]">
            My Socials // Direct Links
          </span>
          <span className="font-mono text-[10px] text-[#A5B0B5]">Click to open</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 rounded-[4px] border border-[#E9E6DF]/18 bg-[#191D20] px-3 py-1.5 text-xs font-medium text-[#E9E6DF] transition-colors hover:border-[#C8F169] hover:text-[#C8F169]"
              >
                <Icon className="h-3.5 w-3.5 text-[#C8F169]" />
                <span>{item.label}</span>
                {item.external && <ExternalLink className="h-3 w-3 opacity-70" />}
              </a>
            );
          })}
        </div>
      </GlassPanel>
    </div>
  );
}
