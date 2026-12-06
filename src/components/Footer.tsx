import {Link} from '../lib/router';
import {FOOTER_NAV_LINKS, STUDIO_CONFIG} from '../data/studio';
import {LEGAL_DOCUMENTS} from '../data/legal';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1B2E47] text-[#EAF1F7] border-t border-[#527DA8]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#527DA8]/25">
          {/* Studio Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {STUDIO_CONFIG.logoAssetUrl ? (
                <img
                  src={STUDIO_CONFIG.logoAssetUrl}
                  alt="Apexeal Studios logo"
                  className="h-10 w-10 object-contain shrink-0"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span
                  title="Official Apexeal Studios logo asset placeholder"
                  aria-hidden="true"
                  className="inline-flex items-center justify-center h-7 px-2 border border-dashed border-[#A8C8E5]/50 text-[10px] tracking-wider text-[#A8C8E5] select-none shrink-0"
                >
                  LOGO
                </span>
              )}
              <p className="font-display text-lg tracking-wider uppercase text-[#EAF1F7]">
                {STUDIO_CONFIG.name}
              </p>
            </div>
            <p className="font-display text-sm text-[#A8C8E5]">
              {STUDIO_CONFIG.motto}
            </p>
            <p className="text-sm text-[#A8C8E5]/80 leading-relaxed max-w-md">
              {STUDIO_CONFIG.attribution} An independent development studio creating original software, games, and digital experiences.
            </p>
          </div>

          {/* Primary Site Links */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-xs tracking-wider uppercase text-[#A8C8E5]">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block py-0.5 text-[#EAF1F7]/85 hover:text-[#A8C8E5] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Documents */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-xs tracking-wider uppercase text-[#A8C8E5]">
              Legal Information
            </h2>
            <ul className="space-y-2 text-sm">
              {LEGAL_DOCUMENTS.map((doc) => (
                <li key={doc.slug}>
                  <Link
                    to={`/legal/${doc.slug}`}
                    className="inline-block py-0.5 text-[#EAF1F7]/85 hover:text-[#A8C8E5] transition-colors"
                  >
                    {doc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#A8C8E5]/80">
          <p>
            &copy; {currentYear} {STUDIO_CONFIG.name}. All rights reserved.
          </p>
          <p>{STUDIO_CONFIG.attribution}</p>
        </div>
      </div>
    </footer>
  );
}
