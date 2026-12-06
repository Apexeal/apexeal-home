import {ArrowRight} from 'lucide-react';
import {Link} from '../lib/router';
import type {NewsEntry} from '../data/news';

interface NewsCardProps {
  entry: NewsEntry;
}

export function NewsCard({entry}: NewsCardProps) {
  return (
    <article
      className={`p-6 sm:p-8 border transition-colors ${
        entry.isSamplePlaceholder
          ? 'bg-[#F4F8FB] border-dashed border-[#527DA8]'
          : 'bg-white border-[#527DA8]/25'
      }`}
    >
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#527DA8]">
        <span>{entry.category}</span>
        <span aria-hidden="true">·</span>
        <span>{entry.publishedLabel}</span>
        {entry.isSamplePlaceholder && (
          <>
            <span aria-hidden="true">·</span>
            <span className="text-[#243B5A]">Sample Placeholder Format</span>
          </>
        )}
      </div>

      <h3 className="mt-3 font-display text-xl sm:text-2xl text-[#243B5A]">
        {entry.title}
      </h3>

      <p className="mt-3 text-sm sm:text-[15px] text-[#344B62] leading-relaxed">
        {entry.summary}
      </p>

      {entry.body.length > 0 && (
        <div className="mt-4 space-y-2.5 text-sm text-[#344B62]/90 leading-relaxed">
          {entry.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      )}

      {entry.relatedProjectSlug && entry.relatedProjectName && (
        <div className="mt-5 pt-4 border-t border-[#527DA8]/20">
          <Link
            to={`/projects/${entry.relatedProjectSlug}`}
            className="inline-flex items-center gap-2 text-xs text-[#243B5A] hover:text-[#527DA8] transition-colors"
          >
            <span>Related Project: {entry.relatedProjectName}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </article>
  );
}
