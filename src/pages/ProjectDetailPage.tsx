import {ArrowLeft, ArrowRight, ExternalLink} from 'lucide-react';
import {Link} from '../lib/router';
import {getDetailedProjects, getProjectBySlug} from '../data/projects';
import {STUDIO_CONFIG} from '../data/studio';
import {ProjectArtwork} from '../components/ProjectArtwork';
import {ProjectStatusLabel} from '../components/ProjectStatusLabel';

interface ProjectDetailPageProps {
  slug: string;
}

export function ProjectDetailPage({slug}: ProjectDetailPageProps) {
  const project = getProjectBySlug(slug);

  if (!project || project.presentation === 'minimal') {
    const isMinimalProject = project?.presentation === 'minimal';

    return (
      <section className="bg-[#EAF1F7] text-[#344B62] pt-36 pb-24 min-h-[70vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {isMinimalProject && project ? (
            <ProjectStatusLabel
              status={project.status}
              accentColor="#243B5A"
              borderColor="#527DA8"
              backgroundColor="#FFFFFF"
            />
          ) : (
            <p className="text-xs tracking-[0.16em] uppercase text-[#527DA8]">
              Project Directory
            </p>
          )}
          <h1 className="font-display text-3xl sm:text-4xl text-[#243B5A]">
            {isMinimalProject && project ? project.name : 'Project Not Found'}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed">
            {isMinimalProject
              ? 'This project is currently in development. Further details have not been publicly disclosed.'
              : 'The requested project page could not be found in the Apexeal Studios directory.'}
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm bg-[#243B5A] text-[#EAF1F7] hover:bg-[#344B62] transition-colors focus-visible-dark"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </section>
    );
  }

  const {theme} = project;
  const detailedProjects = getDetailedProjects();
  const currentIndex = detailedProjects.findIndex((item) => item.slug === project.slug);
  const nextProject =
    detailedProjects[(currentIndex + 1) % detailedProjects.length];

  return (
    <div
      style={{
        backgroundColor: theme.surfaceBg,
        color: theme.textPrimary,
      }}
    >
      {/* Top Project Header */}
      <section className="pt-32 pb-14 md:pb-20 border-b" style={{borderColor: theme.borderColor}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs tracking-wide transition-opacity hover:opacity-80"
            style={{color: theme.accentColor}}
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Projects</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  {project.category && (
                    <span
                      className="text-xs tracking-wide"
                      style={{color: theme.accentColor}}
                    >
                      {project.category}
                    </span>
                  )}
                  <ProjectStatusLabel
                    status={project.status}
                    accentColor={theme.accentColor}
                    borderColor={theme.borderColor}
                    backgroundColor={theme.surfaceSecondary}
                  />
                </div>

                <h1
                  className="font-display text-3xl sm:text-5xl leading-tight"
                  style={{color: theme.textPrimary}}
                >
                  {project.name}
                </h1>

                {project.description && (
                  <p
                    className="text-base leading-relaxed"
                    style={{color: theme.textMuted}}
                  >
                    {project.description}
                  </p>
                )}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                {project.externalUrl ? (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs tracking-wide transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: theme.accentColor,
                      color: theme.accentTextOnButton,
                    }}
                  >
                    <span>{project.externalLabel || 'Visit Project Website'}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    className="inline-flex items-center px-4 py-2.5 text-xs border"
                    style={{
                      borderColor: theme.borderColor,
                      color: theme.textMuted,
                    }}
                  >
                    External destination not yet published
                  </span>
                )}
              </div>
            </div>

            <div
              className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[360px] overflow-hidden border"
              style={{
                borderColor: theme.borderColor,
                backgroundColor: theme.surfaceSecondary,
              }}
            >
              <ProjectArtwork
                src={project.image || ''}
                alt={project.imageAlt || project.name}
                title={project.name}
                theme={theme}
                className="lg:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project Focus & Visual Direction */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div
            className="lg:col-span-7 p-8 border space-y-5"
            style={{
              backgroundColor: theme.surfaceSecondary,
              borderColor: theme.borderColor,
            }}
          >
            <h2
              className="font-display text-xl sm:text-2xl"
              style={{color: theme.textPrimary}}
            >
              Core Focus
            </h2>
            <ul className="space-y-3">
              {(project.designFocus || []).map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed"
                  style={{color: theme.textMuted}}
                >
                  <span
                    className="text-xs tabular-nums pt-0.5 shrink-0"
                    style={{color: theme.accentColor}}
                  >
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="lg:col-span-5 p-8 border flex flex-col justify-between gap-6"
            style={{
              backgroundColor: theme.surfaceSecondary,
              borderColor: theme.borderColor,
            }}
          >
            <div className="space-y-4">
              <h2
                className="font-display text-xl sm:text-2xl"
                style={{color: theme.textPrimary}}
              >
                Identity &amp; Attribution
              </h2>
              {project.visualDirectionSummary && (
                <p className="text-sm leading-relaxed" style={{color: theme.textMuted}}>
                  {project.visualDirectionSummary}
                </p>
              )}
              <p className="text-xs pt-2" style={{color: theme.accentColor}}>
                {STUDIO_CONFIG.attribution}
              </p>
            </div>

            {project.ipNotice && (
              <div
                className="pt-4 border-t text-xs leading-relaxed"
                style={{
                  borderColor: theme.borderColor,
                  color: theme.textMuted,
                }}
              >
                {project.ipNotice}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Next Project Navigation */}
      {nextProject && (
        <section
          className="py-12 border-t"
          style={{borderColor: theme.borderColor}}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs" style={{color: theme.textMuted}}>
                Next in Portfolio
              </p>
              <p className="font-display text-lg" style={{color: theme.textPrimary}}>
                {nextProject.name}
              </p>
            </div>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs border transition-opacity hover:opacity-85 whitespace-nowrap shrink-0"
              style={{
                borderColor: theme.accentColor,
                color: theme.accentColor,
              }}
            >
              <span>Explore {nextProject.name}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
