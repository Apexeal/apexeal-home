import {useMemo, useState} from 'react';
import {PROJECTS, type ProjectCategoryGroup} from '../data/projects';
import {ProjectCard} from '../components/ProjectCard';

type FilterOption = 'All' | ProjectCategoryGroup;

const FILTER_OPTIONS: {label: string; value: FilterOption}[] = [
  {label: 'All Projects', value: 'All'},
  {label: 'Video Games', value: 'Video Game'},
  {label: 'Software Applications', value: 'Software Application'},
];

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.categoryGroup === activeFilter);
  }, [activeFilter]);

  return (
    <div>
      {/* Dark Page Header */}
      <section className="bg-[#243B5A] text-[#EAF1F7] pt-32 pb-20 border-b border-[#527DA8]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A8C8E5]">
              Project Directory
            </p>
            <h1 className="font-display text-3xl sm:text-5xl text-[#EAF1F7]">
              Our Projects.
            </h1>
            <p className="text-sm sm:text-base text-[#EAF1F7]/85 leading-relaxed">
              Every Apexeal Studios project is built with its own purpose, visual language, and technical direction—spanning simulation games, tabletop utilities, card-gaming tools, emulation software, and interactive fiction.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar & Directory Grid */}
      <section className="bg-[#EAF1F7] text-[#344B62] py-16 md:py-24 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Interactive Category Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#527DA8]/20">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-2 p-1 bg-[#DCE7F2] border border-[#527DA8]/25"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setActiveFilter(option.value)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-2 text-xs transition-colors whitespace-nowrap shrink-0 focus-visible-dark ${
                      isSelected
                        ? 'bg-[#243B5A] text-[#EAF1F7]'
                        : 'text-[#344B62] hover:text-[#243B5A] hover:bg-white/60'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#527DA8] tabular-nums">
              Showing {filteredProjects.length} of {PROJECTS.length} projects
            </p>
          </div>

          {/* Spacious Directory Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => {
              const isOddTrailingMinimal =
                project.presentation === 'minimal' &&
                index === filteredProjects.length - 1 &&
                filteredProjects.length % 2 === 1;

              return (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  variant="directory"
                  fullSpan={isOddTrailingMinimal}
                />
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#527DA8]/20 text-xs text-[#527DA8] leading-relaxed">
            Developed by Apexeal Studios. External project links and development status labels are displayed only where officially confirmed.
          </div>
        </div>
      </section>
    </div>
  );
}
