import {Mail, Globe} from 'lucide-react';
import {STUDIO_CONFIG} from '../data/studio';
import {Link} from '../lib/router';

export function ContactPage() {
  const {email, enquiriesNote, socialChannels} = STUDIO_CONFIG.contact;

  return (
    <div>
      {/* Dark Page Header */}
      <section className="bg-[#243B5A] text-[#EAF1F7] pt-32 pb-20 border-b border-[#527DA8]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A8C8E5]">
              Communication
            </p>
            <h1 className="font-display text-3xl sm:text-5xl text-[#EAF1F7]">
              Contact Apexeal Studios
            </h1>
            <p className="text-sm sm:text-base text-[#EAF1F7]/85 leading-relaxed">
              Reach out for general studio enquiries, project feedback, or official correspondence.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details (Light Surface) */}
      <section className="bg-[#EAF1F7] text-[#344B62] py-20 md:py-24 min-h-[55vh]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* General Enquiries & Email */}
          <div className="p-8 sm:p-10 bg-white border border-[#527DA8]/25 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-[#527DA8]">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs tracking-[0.16em] uppercase">
                  General Enquiries
                </span>
              </div>
              <h2 className="font-display text-2xl text-[#243B5A]">
                Official Studio Contact
              </h2>
              <p className="text-sm sm:text-base text-[#344B62] leading-relaxed max-w-2xl">
                {enquiriesNote}
              </p>
            </div>

            <div className="pt-5 border-t border-[#527DA8]/20">
              {email ? (
                <div className="space-y-2">
                  <p className="text-xs text-[#527DA8]">Official Email Address</p>
                  <a
                    href={`mailto:${email}`}
                    className="inline-block font-mono text-base sm:text-lg text-[#243B5A] underline underline-offset-4 hover:text-[#527DA8] transition-colors focus-visible-dark break-all"
                  >
                    {email}
                  </a>
                </div>
              ) : (
                <div className="p-5 bg-[#F4F8FB] border border-dashed border-[#527DA8]/50 space-y-2">
                  <p className="text-xs tracking-wide uppercase text-[#527DA8]">
                    Email Placeholder — Pending Publication
                  </p>
                  <p className="text-sm text-[#243B5A]">
                    An official Apexeal Studios contact email address has not been published yet and will appear here once configured.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Optional Social Channels */}
          <div className="p-8 sm:p-10 bg-white border border-[#527DA8]/25 space-y-5">
            <div className="flex items-center gap-2.5 text-[#527DA8]">
              <Globe className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs tracking-[0.16em] uppercase">
                Public Channels
              </span>
            </div>
            <h2 className="font-display text-xl text-[#243B5A]">
              Official Links &amp; Channels
            </h2>

            {socialChannels.length > 0 ? (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialChannels.map((channel) => (
                  <li key={channel.url}>
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 border border-[#527DA8]/30 hover:border-[#243B5A] text-sm text-[#243B5A] transition-colors focus-visible-dark"
                    >
                      <span>{channel.label}</span>
                      <span className="text-xs text-[#527DA8]">External</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#344B62] leading-relaxed">
                Official studio social or repository channels will be listed here once established. No external social accounts are active at this time.
              </p>
            )}
          </div>

          <div className="pt-2 text-xs text-[#527DA8]">
            Looking for legal notices or trademark disclosures? Visit our{' '}
            <Link
              to="/legal"
              className="text-[#243B5A] underline underline-offset-4 hover:text-[#527DA8] focus-visible-dark"
            >
              Legal Information section
            </Link>
            .
          </div>
        </div>
      </section>
    </div>
  );
}
