export type NewsCategory =
  | 'Studio Announcement'
  | 'Project Update'
  | 'Release'
  | 'Important Change'
  | 'Notice';

export interface NewsEntry {
  id: string;
  title: string;
  category: NewsCategory;
  publishedLabel: string;
  summary: string;
  body: string[];
  relatedProjectSlug?: string;
  relatedProjectName?: string;
  isSamplePlaceholder?: boolean;
}

/**
 * Central News & Announcements Data
 * Add confirmed studio announcements, project development updates, or releases here.
 * For initial release, this list remains empty so no unconfirmed dates or milestones are fabricated.
 */
export const NEWS_ENTRIES: NewsEntry[] = [];

/**
 * Clearly marked sample entry demonstrating the reusable NewsCard structure
 * for maintainers preparing future announcements.
 */
export const SAMPLE_NEWS_PREVIEW: NewsEntry = {
  id: 'sample-format-preview',
  title: 'Sample Announcement Format (Placeholder)',
  category: 'Studio Announcement',
  publishedLabel: 'Date Pending Publication',
  summary:
    'This sample entry demonstrates how studio announcements, project updates, and release notes are formatted when published in src/data/news.ts.',
  body: [
    'Confirmed announcements will replace this placeholder layout preview once official studio updates are ready to share.',
    'Entries can reference an associated project in the directory or stand alone as general studio updates.',
  ],
  isSamplePlaceholder: true,
};
