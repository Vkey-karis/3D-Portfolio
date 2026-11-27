/**
 * Central Portfolio Identity & World Configuration (First-Person Perspective)
 * Edit this file to update branding, headlines, about copy, and district coordinates.
 */

export const PORTFOLIO_CONFIG = {
  worldName: "VICTOR'S DIGITAL FRONTIER",
  ownerName: 'Victor Kariuki Kamau',
  primaryTitle: 'Full-Stack Software Developer',
  secondaryTitle: 'Web Developer & Graphics Designer',
  location: 'Nairobi, Kenya',
  availability:
    'I am available for Full-Time, Hybrid, Remote, or On-Site Software Development opportunities.',
  headline: 'Building Digital Experiences That Connect Ideas and Technology.',
  supportingLine:
    'I am a full-stack developer focused on interactive web applications, AI-powered platforms, real-time systems, and thoughtful digital experiences.',
  introGreeting: "Welcome to Victor's Digital Frontier.",
  introSubtext: 'Explore my work, skills, and journey through my interactive 3D world.',
};

export const ABOUT_DATA = {
  heading: 'About Me',
  summary:
    'I am Victor Kariuki Kamau, a Full-Stack Software Developer with a Bachelor of Science in Computer Science. I enjoy designing and developing scalable web applications, real-time systems, AI-powered platforms, and user-friendly digital experiences.',
  extendedSummary:
    'I am passionate about translating business requirements into secure, user-friendly digital solutions that improve organizational performance, reporting, workflow automation, and decision-making.',
  interests: [
    'Full-stack web development',
    'AI-powered applications',
    'Real-time monitoring systems',
    'Interactive user interfaces',
    'Software problem-solving',
    'Digital design',
  ],
  softSkills: [
    'Analytical Thinking',
    'Software Problem Solving',
    'Team Collaboration',
    'Adaptability',
    'Client Communication',
    'Time Management',
    'Attention to Detail',
    'Continuous Learning',
  ],
};

/**
 * District definitions used by both the 3D world (map, teleporting, status HUD)
 * and Quick View navigation.
 */
export const DISTRICTS = [
  {
    id: 'landing-platform',
    code: '01',
    name: 'Landing Platform',
    shortLabel: 'Arrival',
    section: 'overview',
    position: [0, 0, 32],
    spawnPosition: [0, 0.4, 30],
    direction: 'South',
    description: 'My southern arrival platform overlooking the Digital Frontier.',
  },
  {
    id: 'central-hub',
    code: '02',
    name: 'Central Hub',
    shortLabel: 'Hub',
    section: 'overview',
    position: [0, 0, 0],
    spawnPosition: [0, 0.2, 5],
    direction: 'Center',
    description: 'Central navigation plaza connecting every area of my portfolio.',
  },
  {
    id: 'origin-house',
    code: '03',
    name: 'Origin House',
    shortLabel: 'About',
    section: 'about',
    position: [22, 0, -14],
    spawnPosition: [18, 0.2, -10],
    direction: 'Northeast',
    description: 'My personal studio showcasing my background, interests, and engineering philosophy.',
  },
  {
    id: 'tech-workshop',
    code: '04',
    name: 'Tech Workshop',
    shortLabel: 'Skills',
    section: 'skills',
    position: [-22, 0, -14],
    spawnPosition: [-18, 0.2, -10],
    direction: 'Northwest',
    description: 'Interactive stations covering my frontend, backend, database, and real-time skills.',
  },
  {
    id: 'project-district',
    code: '05',
    name: 'Project District',
    shortLabel: 'Projects',
    section: 'projects',
    position: [-28, 0, 8],
    spawnPosition: [-22, 0.2, 8],
    direction: 'West',
    description: 'Four dedicated architectural landmarks showcasing my flagship full-stack and AI projects.',
  },
  {
    id: 'career-ridge',
    code: '06',
    name: 'Career Ridge',
    shortLabel: 'Experience',
    section: 'experience',
    position: [0, 0, -30],
    spawnPosition: [0, 0.2, -22],
    direction: 'North',
    description: 'My walkable career timeline, Freshie Brands studio, and academic archive.',
  },
  {
    id: 'signal-station',
    code: '07',
    name: 'Signal Station',
    shortLabel: 'Contact',
    section: 'contact',
    position: [26, 0, 8],
    spawnPosition: [21, 0.2, 8],
    direction: 'East',
    description: 'My communication tower for direct contact, inquiries, and CV download.',
  },
  {
    id: 'socials-centre',
    code: '08',
    name: 'Socials Centre',
    shortLabel: 'Socials',
    section: 'contact',
    position: [14, 0, 14],
    spawnPosition: [11, 0.2, 11],
    direction: 'Southeast',
    description: 'My direct social hub — walk near to reveal clickable LinkedIn, GitHub, Email, Phone, and CV links.',
  },
];
