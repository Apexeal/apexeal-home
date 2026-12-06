import {useState} from 'react';
import {NEWS_ENTRIES, SAMPLE_NEWS_PREVIEW} from '../data/news';
import {NewsCard} from '../components/NewsCard';

export function NewsPage() {
  const [showSamplePreview, setShowSamplePreview] = useState(false);

  return (
    <div>
      {/* Dark Page Header */}
      <section className="bg-[#243B5A] text-[#EAF1F7] pt-32 pb-20 border-b border-[#527DA8]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A8C8E5]">
              Dispatches &amp; Updates
            </p>
            <h1 className="font-display text-3xl sm:text-5xl text-[#EAF1F7]">
              News &amp; Announcements
            </h1>
            <p className="text-sm sm:text-base text-[#EAF1F7]/85 leading-relaxed">
              A central place for studio announcements, project development updates, new releases, important changes, and future notices from Apexeal Studios.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content (Light Surface) */}
      <section className="bg-[#EAF1F7] text-[#344B62] py-20 md:py-24 min-h-[55vh]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Categories Covered */}
          <div className="pb-6 border-b border-[#527DA8]/20 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#527DA8]">
            <span>Topics published here:</span>
            <span className="text-[#243B5A]">Studio announcements</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#243B5A]">Project development updates</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#243B5A]">New releases</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#243B5A]">Important changes</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#243B5A]">Future announcements</span>
          </div>

          {NEWS_ENTRIES.length > 0 ? (
            <div className="space-y-6">
              {NEWS_ENTRIES.map((entry) => (
                <NewsCard key={entry.id} entry={entry} />
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              <div className="p-8 sm:p-10 bg-white border border-[#527DA8]/25 space-y-4">
                <h2 className="font-display text-2xl text-[#243B5A]">
                  No Published Announcements Yet
                </h2>
                <p className="text-sm sm:text-base text-[#344B62] leading-relaxed max-w-2xl">
                  We have not published any official announcements, release notes, or milestone updates yet. Confirmed news from Apexeal Studios will appear here as our projects progress.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setShowSamplePreview((prev) => !prev)}
                    aria-expanded={showSamplePreview}
                    className="px-4 py-2 text-xs text-[#243B5A] border border-[#527DA8]/45 bg-[#EAF1F7]/60 hover:bg-[#EAF1F7] transition-colors focus-visible-dark"
                  >
                    {showSamplePreview
                      ? 'Hide Sample Entry Format'
                      : 'Preview Sample Entry Format'}
                  </button>
                </div>
              </div>

              {showSamplePreview && (
                <div className="space-y-3">
                  <p className="text-xs text-[#527DA8]">
                    Sample card preview (placeholder only — not an official studio announcement):
                  </p>
                  <NewsCard entry={SAMPLE_NEWS_PREVIEW} />
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
