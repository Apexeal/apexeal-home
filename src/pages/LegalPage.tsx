import {ArrowRight, FileText} from 'lucide-react';
import {Link} from '../lib/router';
import {getLegalDocumentBySlug, LEGAL_DOCUMENTS} from '../data/legal';

interface LegalPageProps {
  docSlug?: string;
}

export function LegalPage({docSlug}: LegalPageProps) {
  const activeDoc = docSlug ? getLegalDocumentBySlug(docSlug) : undefined;

  return (
    <div>
      {/* Dark Page Header */}
      <section className="bg-[#243B5A] text-[#EAF1F7] pt-32 pb-16 border-b border-[#527DA8]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A8C8E5]">
              Legal &amp; Information
            </p>
            <h1 className="font-display text-3xl sm:text-5xl text-[#EAF1F7]">
              {activeDoc ? activeDoc.title : 'Legal Information'}
            </h1>
            <p className="text-sm sm:text-base text-[#EAF1F7]/85 leading-relaxed">
              {activeDoc
                ? activeDoc.subtitle
                : 'Policies, terms, copyright statements, and third-party trademark clarifications for Apexeal Studios.'}
            </p>
          </div>
        </div>
      </section>

      {/* Document Navigation & Content (Light Surface) */}
      <section className="bg-[#EAF1F7] text-[#344B62] py-16 md:py-24 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sidebar Navigation to All 4 Legal Documents */}
          <aside aria-label="Legal documents navigation" className="lg:col-span-4">
            <div className="bg-white border border-[#527DA8]/25 p-6 space-y-4 lg:sticky lg:top-24">
              <h2 className="font-display text-sm uppercase tracking-wider text-[#243B5A]">
                Documents
              </h2>
              <ul className="space-y-1.5">
                <li>
                  <Link
                    to="/legal"
                    aria-current={!activeDoc ? 'page' : undefined}
                    className={`flex items-center justify-between px-3 py-2.5 text-xs transition-colors focus-visible-dark ${
                      !activeDoc
                        ? 'bg-[#243B5A] text-[#EAF1F7]'
                        : 'text-[#344B62] hover:bg-[#EAF1F7]'
                    }`}
                  >
                    <span>Legal Overview</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </li>
                {LEGAL_DOCUMENTS.map((doc) => {
                  const isCurrent = activeDoc?.slug === doc.slug;
                  return (
                    <li key={doc.slug}>
                      <Link
                        to={`/legal/${doc.slug}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`flex items-center justify-between px-3 py-2.5 text-xs transition-colors focus-visible-dark ${
                          isCurrent
                            ? 'bg-[#243B5A] text-[#EAF1F7]'
                            : 'text-[#344B62] hover:bg-[#EAF1F7]'
                        }`}
                      >
                        <span>{doc.title}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Main Legal Document or Overview Directory */}
          <div className="lg:col-span-8">
            {activeDoc ? (
              <article className="bg-white border border-[#527DA8]/25 p-8 sm:p-10 space-y-8">
                <div className="p-4 bg-[#F4F8FB] border border-dashed border-[#527DA8]/60 text-xs text-[#243B5A] leading-relaxed">
                  {activeDoc.statusNote}
                </div>

                <div className="space-y-8">
                  {activeDoc.sections.map((section) => (
                    <section key={section.heading} className="space-y-3">
                      <h2 className="font-display text-lg sm:text-xl text-[#243B5A]">
                        {section.heading}
                      </h2>
                      <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#344B62]">
                        {section.paragraphs.map((paragraph, index) => (
                          <p
                            key={index}
                            className={
                              paragraph.startsWith('[DRAFT PLACEHOLDER]')
                                ? 'p-3.5 bg-[#F4F8FB] border border-dashed border-[#527DA8]/50 text-[#243B5A] text-xs sm:text-sm'
                                : undefined
                            }
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </article>
            ) : (
              <div className="space-y-6">
                <div className="bg-white border border-[#527DA8]/25 p-8 space-y-3">
                  <h2 className="font-display text-2xl text-[#243B5A]">
                    Studio Legal Documents
                  </h2>
                  <p className="text-sm text-[#344B62] leading-relaxed">
                    Select any document below to review its full text. Sections marked as draft placeholders indicate items awaiting final legal confirmation prior to commercial publication.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {LEGAL_DOCUMENTS.map((doc) => (
                    <Link
                      key={doc.slug}
                      to={`/legal/${doc.slug}`}
                      className="group bg-white border border-[#527DA8]/25 p-6 flex flex-col justify-between gap-5 hover:border-[#243B5A] transition-colors focus-visible-dark"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-[#527DA8]">
                          <FileText className="w-4 h-4" aria-hidden="true" />
                          <span className="text-xs uppercase tracking-wider">
                            Document
                          </span>
                        </div>
                        <h3 className="font-display text-lg text-[#243B5A] group-hover:text-[#527DA8] transition-colors">
                          {doc.title}
                        </h3>
                        <p className="text-xs text-[#344B62] leading-relaxed">
                          {doc.subtitle}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-2 text-xs text-[#243B5A]">
                        <span>Read {doc.shortTitle}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
