import {ArrowRight} from 'lucide-react';
import {Link} from '../lib/router';
import {STUDIO_CONFIG, STUDIO_VALUES} from '../data/studio';

export function AboutPage() {
  return (
    <div>
      {/* Dark Page Header */}
      <section className="bg-[#243B5A] text-[#EAF1F7] pt-32 pb-20 border-b border-[#527DA8]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A8C8E5]">
              About the Studio
            </p>
            <h1 className="font-display text-3xl sm:text-5xl text-[#EAF1F7]">
              {STUDIO_CONFIG.name}
            </h1>
            <p className="font-display text-lg sm:text-xl text-[#A8C8E5]">
              {STUDIO_CONFIG.motto}
            </p>
            <p className="text-sm sm:text-base text-[#EAF1F7]/85 leading-relaxed">
              We are an independent development studio exploring ideas across software, games, and digital experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are / Mission / Vision (Light Surface) */}
      <section className="bg-[#EAF1F7] text-[#344B62] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Who We Are */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pb-14 border-b border-[#527DA8]/20">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl sm:text-3xl text-[#243B5A]">
                Who We Are
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-base leading-relaxed">
              <p>
                We are an independent development studio dedicated to exploring ideas, creating innovative software, and developing ambitious digital experiences.
              </p>
              <p>
                We work across different industries and interests, embracing creativity, experimentation, and the freedom to pursue projects beyond conventional boundaries.
              </p>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-white border border-[#527DA8]/25 space-y-4">
              <p className="text-xs tracking-[0.16em] uppercase text-[#527DA8]">
                Direction
              </p>
              <h2 className="font-display text-2xl text-[#243B5A]">
                Our Mission
              </h2>
              <p className="text-sm sm:text-base text-[#344B62] leading-relaxed">
                To build innovative software, digital experiences, and ambitious projects while exploring possibilities beyond conventional industry limitations.
              </p>
            </div>

            <div className="p-8 bg-white border border-[#527DA8]/25 space-y-4">
              <p className="text-xs tracking-[0.16em] uppercase text-[#527DA8]">
                Outlook
              </p>
              <h2 className="font-display text-2xl text-[#243B5A]">
                Our Vision
              </h2>
              <p className="text-sm sm:text-base text-[#344B62] leading-relaxed">
                To remain an independent studio where creativity, experimentation, and quality take priority. We aim to create projects that people enjoy, appreciate, and remember.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values (Dark Surface) */}
      <section className="bg-[#243B5A] text-[#EAF1F7] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 pb-12 border-b border-[#527DA8]/30">
            <p className="text-xs tracking-[0.16em] uppercase text-[#A8C8E5]">
              Principles
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#EAF1F7]">
              Our Values
            </h2>
            <p className="text-sm sm:text-base text-[#A8C8E5]/90 leading-relaxed">
              Five core principles guide how we choose, design, and build every project.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDIO_VALUES.map((value, index) => (
              <div
                key={value.name}
                className="p-7 bg-[#344B62]/65 border border-[#527DA8]/35 space-y-3"
              >
                <p className="text-xs text-[#A8C8E5] tabular-nums">
                  0{index + 1}.
                </p>
                <h3 className="font-display text-xl text-[#EAF1F7]">
                  {value.name}
                </h3>
                <p className="text-sm text-[#EAF1F7]/85 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Attribution & Next Step (Light Surface) */}
      <section className="bg-[#EAF1F7] text-[#344B62] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <p className="font-display text-xl text-[#243B5A]">
              {STUDIO_CONFIG.attribution}
            </p>
            <p className="text-sm text-[#344B62]">
              Explore our active portfolio to see how these principles take shape across different mediums.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm bg-[#243B5A] text-[#EAF1F7] hover:bg-[#344B62] transition-colors focus-visible-dark whitespace-nowrap shrink-0"
          >
            <span>Explore Our Projects</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
