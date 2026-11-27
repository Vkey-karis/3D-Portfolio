import { DISTRICTS } from '../data/portfolio';
import { SKILL_STATIONS } from '../data/skills';
import { PROJECTS } from '../data/projects';
import { EXPERIENCES } from '../data/experience';

/**
 * Unified list of all interactable landmarks in the 3D world.
 * Each item has: id, type, label, actionText, position [x,y,z], radius, payload
 */
export function buildInteractables() {
  const items = [
    {
      id: 'interact-central-hub',
      type: 'map',
      label: 'World Navigation Terminal',
      actionText: 'Open World Map',
      position: [0, 0, 0],
      radius: 4.0,
      payload: { section: 'map' },
    },
    {
      id: 'interact-origin-house',
      type: 'about',
      label: 'Origin House — My Story & Desk',
      actionText: 'Read My Story',
      position: [22, 0, -16.6],
      radius: 2.1,
      payload: { section: 'about' },
    },
    {
      id: 'interact-education-archive',
      type: 'education',
      label: 'Academic Archive — Education & Certifications',
      actionText: 'View Education',
      position: [0, 0, -40],
      radius: 3.8,
      payload: { section: 'education' },
    },
    {
      id: 'interact-signal-station',
      type: 'contact',
      label: 'Signal Station — Contact & CV',
      actionText: 'Open Signal Station',
      position: [25, 0, 8],
      radius: 4.0,
      payload: { section: 'contact' },
    },
    {
      id: 'interact-socials-centre',
      type: 'socials',
      label: 'Socials Centre',
      actionText: 'View Socials',
      position: [14, 0, 14],
      radius: 4.8,
      payload: { section: 'socials' },
    },
  ];

  for (const station of SKILL_STATIONS) {
    items.push({
      id: station.id,
      type: 'skill',
      label: station.title,
      actionText: `Inspect ${station.shortTitle}`,
      position: station.position,
      radius: 3.2,
      payload: station,
    });
  }

  for (const project of PROJECTS) {
    items.push({
      id: project.id,
      type: 'project',
      label: project.shortTitle,
      actionText: `Explore ${project.shortTitle}`,
      position: project.position,
      radius: 3.8,
      payload: project,
    });
  }

  for (const exp of EXPERIENCES) {
    items.push({
      id: exp.id,
      type: 'experience',
      label: exp.company,
      actionText: `View ${exp.company}`,
      position: exp.position3D,
      radius: 3.4,
      payload: exp,
    });
  }

  return items;
}

export function getNearestDistrict(x, z) {
  let closest = DISTRICTS[1];
  let bestDist = Infinity;
  for (const d of DISTRICTS) {
    const dist = Math.hypot(x - d.position[0], z - d.position[2]);
    if (dist < bestDist) {
      bestDist = dist;
      closest = d;
    }
  }
  return closest;
}
