import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {Link} from '../lib/router';
import {STUDIO_CONFIG} from '../data/studio';
import {PROJECTS} from '../data/projects';
import {ProjectCard} from '../components/ProjectCard';

export function HomePage() {
  return (
    <div>
      {/* Section A — Hero (Dark Corporate Treatment) */}
      <section className="relative min-h-[84vh] flex items-center bg-[#243B5A] text-[#EAF1F7] overflow-hidden pt-24 pb-20">
        {/* Atmospheric Mountain & Horizon Background */}
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={STUDIO_CONFIG.heroImage}
            alt={STUDIO_CONFIG.heroImageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(24, 41, 64, 0.72) 0%, rgba(36, 59, 90, 0.58) 45%, rgba(28, 47, 73, 0.92) 100%)',
            }}
          />
          {/* Subtle Geometric Horizon Frame Lines */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#A8C8E5]/35 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-3xl space-y-6"
          >
            <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#A8C8E5]">
              Independent Development Studio
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] leading-[1.08] tracking-wide uppercase text-[#EAF1F7]">
              {STUDIO_CONFIG.name}
            </h1>

            <p className="font-display text-xl sm:text-2xl lg:text-3xl text-[#A8C8E5]">
              {STUDIO_CONFIG.motto}
            </p>

            <p className="text-base sm:text-lg text-[#EAF1F7]/90 leading-relaxed max-w-2xl">
              {STUDIO_CONFIG.shortTagline}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm bg-[#EAF1F7] text-[#243B5A] hover:bg-[#A8C8E5] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center justify-center px-6 py-3 text-sm text-[#EAF1F7] border border-[#A8C8E5]/55 bg-[#243B5A]/60 hover:bg-[#344B62] hover:border-[#A8C8E5] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Discover Apexeal
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section B — Studio Introduction (Light Cold White Surface) */}
      <section className="bg-[#EAF1F7] text-[#344B62] py-20 md:py-28 border-b border-[#527DA8]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs tracking-[0.16em] uppercase text-[#527DA8]">
                Studio Philosophy
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#243B5A] leading-tight">
                Ideas Worth Exploring.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 text-base leading-relaxed text-[#344B62]">
              <p>
                We believe great projects begin with curiosity. At Apexeal Studios, we explore new ideas, experiment with different technologies, and develop experiences across a variety of interests.
              </p>
              <p>
                Our independence allows us to pursue projects because they are worth creating, not because they fit a predetermined category.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm text-[#243B5A] hover:text-[#527DA8] transition-colors focus-visible-dark border-b border-[#527DA8]/50 pb-1"
                >
                  <span>About Apexeal Studios</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section C — Featured Projects (Dark Deep Blue Surface) */}
      <section className="bg-[#243B5A] text-[#EAF1F7] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-[#527DA8]/30">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs tracking-[0.16em] uppercase text-[#A8C8E5]">
                Portfolio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#EAF1F7]">
                Our Projects.
              </h2>
              <p className="text-sm sm:text-base text-[#A8C8E5]/90 leading-relaxed">
                A collection of independent projects, each with its own purpose, identity, and direction.
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-[#A8C8E5] hover:text-[#EAF1F7] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Project Directory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={{
                  ...project,
                  featuredSpan: index === 0 ? 'wide' : 'standard',
                }}
                variant="featured"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section D — Studio Updates & Contact Invitation (Light Cold White Surface) */}
      <section className="bg-[#EAF1F7] text-[#344B62] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-white border border-[#527DA8]/25 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs tracking-[0.16em] uppercase text-[#527DA8]">
                  News &amp; Announcements
                </p>
                <h2 className="font-display text-2xl text-[#243B5A]">
                  Follow Our Progress.
                </h2>
                <p className="text-sm text-[#344B62] leading-relaxed">
                  Studio announcements, project development updates, releases, and important notices are published in our News section.
                </p>
              </div>
              <div>
                <Link
                  to="/news"
                  className="inline-flex items-center gap-2 text-sm text-[#243B5A] hover:text-[#527DA8] transition-colors focus-visible-dark border-b border-[#527DA8]/50 pb-1"
                >
                  <span>Visit News Page</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="p-8 bg-white border border-[#527DA8]/25 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs tracking-[0.16em] uppercase text-[#527DA8]">
                  General Enquiries
                </p>
                <h2 className="font-display text-2xl text-[#243B5A]">
                  Get in Touch.
                </h2>
                <p className="text-sm text-[#344B62] leading-relaxed">
                  Official studio contact details and communication channels are maintained on our Contact page.
                </p>
              </div>
              <div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm text-[#243B5A] hover:text-[#527DA8] transition-colors focus-visible-dark border-b border-[#527DA8]/50 pb-1"
                >
                  <span>Go to Contact Page</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
