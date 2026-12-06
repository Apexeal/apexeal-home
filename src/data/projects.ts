import hashrateImg from '../assets/images/project_hashrate_terminal_1796523096593.jpg';
import antideckImg from '../assets/images/project_antideck_cards_1796523095843.jpg';
import neoforgeImg from '../assets/images/project_neoforge_tactical_1796523096518.jpg';
import kyreoImg from '../assets/images/project_kyreo_handheld_1796523096971.jpg';

export type ProjectCategoryGroup = 'Video Game' | 'Software Application';

export type ProjectClassification =
  | 'Established Product'
  | 'Beta'
  | 'In Development';

export type ProjectPresentationMode = 'standard' | 'minimal';

export interface ProjectTheme {
  surfaceBg: string;
  surfaceSecondary: string;
  borderColor: string;
  accentColor: string;
  accentTextOnButton: string;
  textPrimary: string;
  textMuted: string;
  isLightSurface?: boolean;
}

export interface ProjectItem {
  slug: string;
  name: string;
  categoryGroup: ProjectCategoryGroup;
  status: ProjectClassification;
  presentation: ProjectPresentationMode;
  category?: string;
  summary?: string;
  description?: string;
  designFocus?: string[];
  visualDirectionSummary?: string;
  image?: string;
  imageAlt?: string;
  /** Populate only when an official public URL exists */
  externalUrl?: string;
  externalLabel?: string;
  /** Required third-party IP or non-affiliation notice */
  ipNotice?: string;
  featuredSpan?: 'wide' | 'standard';
  theme: ProjectTheme;
}

/**
 * Central Portfolio Configuration
 * Classifications:
 * - AntiDeck: Established Product
 * - NEOFORGE: Established Product
 * - Kyreo: Established Product
 * - HASHRATE: Beta
 * - Tales from a Forgotten Land: In Development (minimal undisclosed postcard)
 */
export const PROJECTS: ProjectItem[] = [
  {
    slug: 'hashrate',
    name: 'HASHRATE',
    category: 'Video Game / Business Simulation',
    categoryGroup: 'Video Game',
    status: 'Beta',
    presentation: 'standard',
    summary:
      'A terminal-first business simulation in which players start with a small cryptocurrency mining operation and develop it into a sophisticated technology company.',
    description:
      'HASHRATE is a focused, command-driven business simulation currently in Beta. Beginning with a modest cryptocurrency mining rig, players oversee mining operations, hardware engineering, dynamic cryptocurrency markets, company management, and corporate expansion.',
    designFocus: [
      'Terminal-first interface and operational telemetry',
      'Mining operations and hardware engineering progression',
      'Cryptocurrency market dynamics',
      'Business management and corporate expansion',
    ],
    visualDirectionSummary:
      'Dark terminal interface with phosphor green highlights, emerald accents, financial telemetry aesthetics, and cyberpunk-inspired technology.',
    image: hashrateImg,
    imageAlt:
      'Dark industrial workstation monitor displaying emerald-green market telemetry and cryptographic hash matrices',
    externalUrl: 'https://apexeal.github.io/kmlcrypto-/#top',
    externalLabel: 'Visit HASHRATE',
    featuredSpan: 'wide',
    theme: {
      surfaceBg: '#09110E',
      surfaceSecondary: '#101D18',
      borderColor: '#1E4032',
      accentColor: '#34D399',
      accentTextOnButton: '#06120D',
      textPrimary: '#E7F6EF',
      textMuted: '#9AC3B1',
    },
  },
  {
    slug: 'antideck',
    name: 'AntiDeck',
    category: 'Software Application / Trading Card Game Platform',
    categoryGroup: 'Software Application',
    status: 'Established Product',
    presentation: 'standard',
    summary:
      'A trading card game deck-building and management platform built to help players organize collections, construct decks, and manage their strategies.',
    description:
      'AntiDeck is an established trading card game platform from Apexeal Studios. It provides practical collection organization, structured deck construction, and clear deck-management tools designed for active tabletop and digital card players.',
    designFocus: [
      'Card collection organization and indexing',
      'Structured deck construction workflows',
      'Practical deck-management tools for players',
    ],
    visualDirectionSummary:
      'Dark interface direction paired with crisp cyan accents and clean geometric card-gaming structure.',
    image: antideckImg,
    imageAlt:
      'Matte-black geometric trading cards fanned across dark slate illuminated by subtle cyan edge lighting',
    externalUrl:
      'https://script.google.com/a/kmlhs.org/macros/s/AKfycbyN4jObRdmYdBliDnWD_RrOykit35M12xYGGgbxNeEqFa86-Rc9SwWtV-egQFP0A4pc/exec',
    externalLabel: 'Open AntiDeck',
    featuredSpan: 'standard',
    theme: {
      surfaceBg: '#0B131C',
      surfaceSecondary: '#121E2B',
      borderColor: '#1C394E',
      accentColor: '#22D3EE',
      accentTextOnButton: '#07141B',
      textPrimary: '#EAF4FA',
      textMuted: '#94B3C7',
    },
  },
  {
    slug: 'neoforge',
    name: 'NEOFORGE',
    category: 'Software Application / Tabletop Wargaming Utility',
    categoryGroup: 'Software Application',
    status: 'Established Product',
    presentation: 'standard',
    summary:
      'A dedicated Warhammer 40,000 army-building platform designed to streamline roster construction, points tracking, and army management through a modern digital interface.',
    description:
      'NEOFORGE is an established tabletop wargaming utility built for clear, structured Warhammer 40,000 army planning. It streamlines roster construction, points tracking, and army management within a modern digital interface.',
    designFocus: [
      'Streamlined roster construction',
      'Clear points tracking and detachment structuring',
      'Modern tactical army management interface',
    ],
    visualDirectionSummary:
      'Industrial, tactical, structured, and technological aesthetic with dark gunmetal backgrounds and high-contrast details.',
    image: neoforgeImg,
    imageAlt:
      'Dark steel workbench with high-contrast architectural terrain blueprints and tactical grid markings',
    externalUrl:
      'https://script.google.com/a/kmlhs.org/macros/s/AKfycbxGaLcXgwqzdn2KcvyRsijUYrBwO69TQw0i-ShSHESM0A5UB2rUNE23UiyVohzVNd94/exec',
    externalLabel: 'Open NEOFORGE',
    ipNotice:
      'NEOFORGE is an independent project developed by Apexeal Studios. It is not affiliated with, endorsed by, or associated with Games Workshop.',
    featuredSpan: 'standard',
    theme: {
      surfaceBg: '#14171A',
      surfaceSecondary: '#1D2126',
      borderColor: '#353C45',
      accentColor: '#E09F3E',
      accentTextOnButton: '#14110B',
      textPrimary: '#F1F3F5',
      textMuted: '#A7B0BA',
    },
  },
  {
    slug: 'kyreo',
    name: 'Kyreo',
    category: 'Software Application / Emulator',
    categoryGroup: 'Software Application',
    status: 'Established Product',
    presentation: 'standard',
    summary:
      'A Game Boy-focused emulator designed primarily around Game Boy Advance games, with support for other compatible Game Boy-family systems.',
    description:
      'Kyreo is an established independent emulation software project centered on handheld gaming playability and preservation. Designed primarily around Game Boy Advance titles, Kyreo also supports compatible systems across the wider Game Boy hardware family.',
    designFocus: [
      'Primary focus on Game Boy Advance compatibility',
      'Support for compatible Game Boy-family systems',
      'Focused, hardware-inspired user experience',
    ],
    visualDirectionSummary:
      'Distinctive independent identity separated from the Apexeal corporate palette—warm limestone, frosted graphite, and tactile amber accents.',
    image: kyreoImg,
    imageAlt:
      'Frosted-graphite portable handheld console with warm amber controls resting on a smooth limestone surface',
    externalUrl: 'https://apexeal.github.io/KMLwikEpedia/#how-emulators-work',
    externalLabel: 'Visit Kyreo',
    featuredSpan: 'standard',
    theme: {
      surfaceBg: '#F4F0E8',
      surfaceSecondary: '#EAE4D8',
      borderColor: '#CFC6B4',
      accentColor: '#C2591C',
      accentTextOnButton: '#FFFDF9',
      textPrimary: '#24211D',
      textMuted: '#5C544B',
      isLightSurface: true,
    },
  },
  {
    slug: 'tales-from-a-forgotten-land',
    name: 'Tales from a Forgotten Land',
    categoryGroup: 'Video Game',
    status: 'In Development',
    presentation: 'minimal',
    featuredSpan: 'standard',
    theme: {
      surfaceBg: '#1A2D46',
      surfaceSecondary: '#243B5A',
      borderColor: '#527DA8',
      accentColor: '#A8C8E5',
      accentTextOnButton: '#243B5A',
      textPrimary: '#EAF1F7',
      textMuted: '#A8C8E5',
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getDetailedProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.presentation === 'standard');
}
