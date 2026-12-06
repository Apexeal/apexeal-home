export interface LegalSection {
  heading: string;
  paragraphs: string[];
  isDraftPlaceholder?: boolean;
}

export interface LegalDocument {
  slug: 'privacy' | 'terms' | 'copyright' | 'trademarks';
  title: string;
  shortTitle: string;
  subtitle: string;
  statusNote: string;
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    shortTitle: 'Privacy Policy',
    subtitle: 'How visitor information and privacy considerations are handled on this website.',
    statusNote:
      'DRAFT PLACEHOLDER — Specific legal entity details, contact information, and jurisdictional provisions require confirmation prior to final publication.',
    sections: [
      {
        heading: '1. Overview and Scope',
        paragraphs: [
          'This Privacy Policy applies to the official public website of Apexeal Studios. This website is built as a static informational site and does not include user accounts, backend databases, or submission forms.',
        ],
      },
      {
        heading: '2. Information Collection and Hosting',
        paragraphs: [
          'Apexeal Studios does not directly collect personal information through forms, registrations, or advertising trackers on this static website.',
          '[DRAFT PLACEHOLDER] Standard web server or static hosting logs (such as IP addresses or browser request metadata) may be processed by the hosting provider (GitHub Pages). Confirm and document exact hosting and third-party font/asset disclosures before final publication.',
        ],
        isDraftPlaceholder: true,
      },
      {
        heading: '3. Cookies and Local Storage',
        paragraphs: [
          '[DRAFT PLACEHOLDER] Document any cookies, analytics tools, or local storage usage here if added in future revisions. Currently, no tracking cookies or behavioral analytics scripts are enabled.',
        ],
        isDraftPlaceholder: true,
      },
      {
        heading: '4. Privacy Enquiries',
        paragraphs: [
          '[DRAFT PLACEHOLDER] Official privacy contact email address and data controller jurisdiction details will be inserted here once confirmed by Apexeal Studios.',
        ],
        isDraftPlaceholder: true,
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Use',
    shortTitle: 'Terms of Use',
    subtitle: 'General terms governing access to and use of the Apexeal Studios website.',
    statusNote:
      'DRAFT PLACEHOLDER — Governing law, jurisdiction, and formal entity registration details require confirmation prior to final publication.',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        paragraphs: [
          'By accessing this website, you agree to use its informational content lawfully and in accordance with these Terms of Use.',
        ],
      },
      {
        heading: '2. Informational Purpose',
        paragraphs: [
          'Content published on this website describes Apexeal Studios and its independent software and game projects. Project descriptions represent ongoing creative and technical direction and do not constitute binding commercial commitments or service guarantees.',
        ],
      },
      {
        heading: '3. External Links',
        paragraphs: [
          'Where external links to project destinations or resources are provided, Apexeal Studios is not responsible for the availability or content of external third-party platforms.',
        ],
      },
      {
        heading: '4. Governing Law and Updates',
        paragraphs: [
          '[DRAFT PLACEHOLDER] Insert confirmed governing jurisdiction, business registration status (if applicable), and dispute resolution provisions prior to publication.',
        ],
        isDraftPlaceholder: true,
      },
    ],
  },
  {
    slug: 'copyright',
    title: 'Copyright and Intellectual Property',
    shortTitle: 'Copyright & IP',
    subtitle: 'Ownership and attribution notices for original Apexeal Studios works.',
    statusNote:
      'DRAFT PLACEHOLDER — Confirm licensing terms for any open-source components or downloadable assets prior to final publication.',
    sections: [
      {
        heading: '1. Studio Works and Attribution',
        paragraphs: [
          'Original software, written content, visual direction, and creative assets created by Apexeal Studios are protected under applicable copyright laws. Preferred attribution: "Developed by Apexeal Studios."',
        ],
      },
      {
        heading: '2. Official Brand Assets',
        paragraphs: [
          'The name "Apexeal Studios", the motto "Beyond Beginnings.", and associated official studio branding elements belong to Apexeal Studios and may not be used in a way that implies endorsement or misrepresentation.',
        ],
      },
      {
        heading: '3. Project-Specific Rights',
        paragraphs: [
          '[DRAFT PLACEHOLDER] Individual software projects showcased on this site (including HASHRATE, AntiDeck, NEOFORGE, Kyreo, and Tales from a Forgotten Land) may carry separate license terms or notices upon release. Confirm and link specific repository or distribution licenses here.',
        ],
        isDraftPlaceholder: true,
      },
    ],
  },
  {
    slug: 'trademarks',
    title: 'Trademark Information',
    shortTitle: 'Trademarks',
    subtitle:
      'Clarification regarding Apexeal Studios identifiers and third-party intellectual property.',
    statusNote:
      'Active disclaimer policy — Third-party properties referenced by independent projects do not imply official endorsement or affiliation.',
    sections: [
      {
        heading: '1. Independence from Third-Party Rights Holders',
        paragraphs: [
          'Apexeal Studios operates independently. References to existing games, tabletop systems, hardware platforms, or fictional settings in our project descriptions are strictly descriptive of the domain or inspiration of those independent projects and do not imply sponsorship, licensing, endorsement, or official affiliation with any third-party rights holder.',
        ],
      },
      {
        heading: '2. NEOFORGE — Tabletop Wargaming Notice',
        paragraphs: [
          'NEOFORGE is an independent army-building utility developed by Apexeal Studios. Warhammer, Warhammer 40,000, and associated marks are trademarks or registered trademarks of Games Workshop Limited. NEOFORGE is not affiliated with, endorsed by, or associated with Games Workshop.',
        ],
      },
      {
        heading: '3. Tales from a Forgotten Land — Literary Setting Notice',
        paragraphs: [
          'Tales from a Forgotten Land is an independent text-based RPG project inspired by Second Age lore. Middle-earth and The Lord of the Rings are trademarks or properties of their respective rights holders, including the Tolkien Estate and Middle-earth Enterprises. This project does not claim or imply official Tolkien Estate or rights-holder endorsement.',
        ],
      },
      {
        heading: '4. Kyreo — Platform Compatibility Notice',
        paragraphs: [
          'Kyreo is an independent emulation software project. Game Boy and Game Boy Advance are registered trademarks of Nintendo Co., Ltd. Kyreo is not affiliated with, authorized by, or endorsed by Nintendo.',
        ],
      },
      {
        heading: '5. Additional Trademark Inquiries',
        paragraphs: [
          '[DRAFT PLACEHOLDER] Insert official legal/trademark notice contact channel once published.',
        ],
        isDraftPlaceholder: true,
      },
    ],
  },
];

export function getLegalDocumentBySlug(slug: string): LegalDocument | undefined {
  return LEGAL_DOCUMENTS.find((doc) => doc.slug === slug);
}
