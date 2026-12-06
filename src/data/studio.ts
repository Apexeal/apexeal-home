import heroHorizonImage from '../assets/images/hero_apexeal_horizon_1796523095759.jpg';

export interface NavItem {
  label: string;
  to: string;
}

export interface SocialChannel {
  label: string;
  url: string;
}

export interface StudioConfig {
  name: string;
  motto: string;
  attribution: string;
  shortTagline: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  /** Supply path/URL to official logo asset when available; null renders marked placeholder */
  logoAssetUrl: string | null;
  contact: {
    /** Supply official studio email when published; null shows pending publication notice */
    email: string | null;
    enquiriesNote: string;
    /** Add verified social URLs only when official accounts exist */
    socialChannels: SocialChannel[];
  };
}

export const STUDIO_NAV_LINKS: NavItem[] = [
  {label: 'Home', to: '/'},
  {label: 'Projects', to: '/projects'},
  {label: 'About', to: '/about'},
  {label: 'News', to: '/news'},
  {label: 'Contact', to: '/contact'},
];

export const FOOTER_NAV_LINKS: NavItem[] = [
  ...STUDIO_NAV_LINKS,
  {label: 'Legal', to: '/legal'},
];

export const STUDIO_CONFIG: StudioConfig = {
  name: 'Apexeal Studios',
  motto: 'Beyond Beginnings.',
  attribution: 'Developed by Apexeal Studios.',
  shortTagline:
    'An independent development studio exploring ideas and building experiences worth discovering.',
  description:
    'We are Apexeal Studios, an independent development studio dedicated to exploring ideas, creating innovative software, and developing ambitious digital experiences. Driven by creativity, independence, and experimentation, we bring projects to life across a variety of industries and interests. Every project is an opportunity to explore something new, challenge conventional boundaries, and create something worth discovering.',
  heroImage: heroHorizonImage,
  heroImageAlt:
    'Alpine mountain ridges rising above twilight mist beneath a deep blue starry horizon',
  logoAssetUrl: './assets/aistudio/Untitled_Design_8294aa71.png',
  contact: {
    email: 'thefrenchhorn6@gmail.com',
    enquiriesNote:
      'For general studio enquiries, project feedback, or collaboration discussions, reach Apexeal Studios directly using our official contact email below.',
    socialChannels: [],
  },
};

export const STUDIO_VALUES = [
  {
    name: 'Innovation',
    description:
      'We look for thoughtful technical approaches and fresh ways to solve problems rather than defaulting to familiar templates.',
  },
  {
    name: 'Independence',
    description:
      'We pursue projects because they are genuinely worth creating, maintaining full creative direction without external pressure.',
  },
  {
    name: 'Creativity',
    description:
      'Every project is shaped with its own voice, atmosphere, and purpose across games, tools, and interactive worlds.',
  },
  {
    name: 'Quality',
    description:
      'We care deeply about craft, clarity, reliability, and building software that respects the people using it.',
  },
  {
    name: 'Experimentation',
    description:
      'Curiosity drives our work—we explore unfamiliar genres, systems, and technologies to discover what resonates.',
  },
];
