import {ArrowRight, ExternalLink} from 'lucide-react';
import {Link} from '../lib/router';
import type {ProjectItem} from '../data/projects';
import {ProjectStatusLabel} from './ProjectStatusLabel';
import {ProjectIdentityMark} from './ProjectIdentityMark';

interface ProjectCardProps {
  project: ProjectItem;
  variant?: 'featured' | 'directory';
  fullSpan?: boolean;
}

export function ProjectCard({
  project,
  variant = 'featured',
  fullSpan = false,
}: ProjectCardProps) {
  const {theme} = project;

  // Deliberately minimal undisclosed postcard presentation
  if (project.presentation === 'minimal') {
    const spanWide = fullSpan || (variant === 'featured' && project.featuredSpan === 'wide');

    return (
      <article
        aria-label={`${project.name} — ${project.status}`}
        className={`relative flex flex-col items-center justify-center text-center overflow-hidden border p-10 sm:p-14 min-h-[260px] ${
          spanWide ? 'lg:col-span-2' : ''
        }`}
        style={{
          backgroundColor: theme.surfaceBg,
          borderColor: `${theme.borderColor}70`,
          color: theme.textPrimary,
          backgroundImage:
            'radial-gradient(circle at 50% 0%, rgba(168, 200, 229, 0.12), transparent 68%)',
        }}
      >
        {/* Subtle Architectural Corner Framing */}
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 w-3 h-3 border-t border-l"
          style={{borderColor: `${theme.accentColor}66`}}
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 w-3 h-3 border-t border-r"
          style={{borderColor: `${theme.accentColor}66`}}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 w-3 h-3 border-b border-l"
          style={{borderColor: `${theme.accentColor}66`}}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 w-3 h-3 border-b border-r"
          style={{borderColor: `${theme.accentColor}66`}}
        />

        <div className="relative z-10 flex flex-col items-center gap-5 max-w-lg">
          <ProjectStatusLabel
            status={project.status}
            accentColor={theme.accentColor}
            borderColor={`${theme.borderColor}88`}
            backgroundColor="rgba(36, 59, 90, 0.55)"
          />

          <div
            aria-hidden="true"
            className="w-12 h-px"
            style={{backgroundColor: `${theme.accentColor}4D`}}
          />

          <h3
            className="font-display text-2xl sm:text-3xl tracking-tight leading-snug"
            style={{color: theme.textPrimary}}
          >
            {project.name}
          </h3>
        </div>
      </article>
    );
  }

  const isWide = fullSpan || (variant === 'featured' && project.featuredSpan === 'wide');

  return (
    <article
      className={`group flex flex-col overflow-hidden border transition-transform duration-200 hover:-translate-y-0.5 ${
        isWide ? 'lg:col-span-2' : ''
      }`}
      style={{
        backgroundColor: theme.surfaceBg,
        borderColor: theme.borderColor,
        color: theme.textPrimary,
      }}
    >
      {/* Top Identity Accent Line */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full"
        style={{backgroundColor: theme.accentColor}}
      />

      {isWide ? (
        /* Editorial 2-Column Wide Card (No Image) */
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1">
          <div
            className="lg:col-span-5 p-7 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r"
            style={{
              backgroundColor: theme.surfaceSecondary,
              borderColor: theme.borderColor,
            }}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <ProjectIdentityMark
                  slug={project.slug}
                  accentColor={theme.accentColor}
                  borderColor={theme.borderColor}
                />
                <ProjectStatusLabel
                  status={project.status}
                  accentColor={theme.accentColor}
                  borderColor={theme.borderColor}
                  backgroundColor={theme.surfaceBg}
                />
              </div>

              <div className="space-y-2">
                {project.category && (
                  <p className="text-xs tracking-wide" style={{color: theme.accentColor}}>
                    {project.category}
                  </p>
                )}
                <h3
                  className="font-display text-2xl sm:text-3xl tracking-tight"
                  style={{color: theme.textPrimary}}
                >
                  {project.name}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wide transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: theme.accentColor,
                  color: theme.accentTextOnButton,
                }}
              >
                <span>Project Overview</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              {project.externalUrl && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wide border transition-colors whitespace-nowrap shrink-0"
                  style={{
                    borderColor: theme.borderColor,
                    color: theme.textPrimary,
                  }}
                >
                  <span>{project.externalLabel || 'Visit Project'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              {project.summary && (
                <p
                  className="text-sm sm:text-[15px] leading-relaxed"
                  style={{color: theme.textMuted}}
                >
                  {project.summary}
                </p>
              )}

              {project.designFocus && project.designFocus.length > 0 && (
                <ul
                  className="pt-4 border-t grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5"
                  style={{borderColor: theme.borderColor}}
                >
                  {project.designFocus.map((focus, idx) => (
                    <li
                      key={focus}
                      className="flex items-start gap-2.5 text-xs leading-relaxed"
                      style={{color: theme.textMuted}}
                    >
                      <span
                        className="tabular-nums shrink-0"
                        style={{color: theme.accentColor}}
                      >
                        0{idx + 1}.
                      </span>
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {project.visualDirectionSummary && (
              <p
                className="text-xs leading-relaxed pt-4 border-t"
                style={{
                  borderColor: theme.borderColor,
                  color: theme.textMuted,
                }}
              >
                {project.visualDirectionSummary}
              </p>
            )}
          </div>
        </div>
      ) : (
        /* Standard Typographic & Geometric Card (No Image) */
        <div className="flex flex-col justify-between p-6 sm:p-8 flex-1">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <ProjectIdentityMark
                slug={project.slug}
                accentColor={theme.accentColor}
                borderColor={theme.borderColor}
              />
              <ProjectStatusLabel
                status={project.status}
                accentColor={theme.accentColor}
                borderColor={theme.borderColor}
                backgroundColor={theme.surfaceSecondary}
              />
            </div>

            <div className="space-y-2">
              {project.category && (
                <p
                  className="text-xs tracking-wide"
                  style={{color: theme.accentColor}}
                >
                  {project.category}
                </p>
              )}

              <h3
                className="font-display text-2xl sm:text-[26px] tracking-tight"
                style={{color: theme.textPrimary}}
              >
                {project.name}
              </h3>
            </div>

            {(variant === 'directory' ? project.description : project.summary) && (
              <p
                className="text-sm leading-relaxed"
                style={{color: theme.textMuted}}
              >
                {variant === 'directory' ? project.description : project.summary}
              </p>
            )}

            {variant === 'directory' && project.visualDirectionSummary && (
              <div
                className="pt-4 border-t space-y-1.5"
                style={{borderColor: theme.borderColor}}
              >
                <p
                  className="text-xs uppercase tracking-wider"
                  style={{color: theme.accentColor}}
                >
                  Visual &amp; Design Direction
                </p>
                <p className="text-xs leading-relaxed" style={{color: theme.textMuted}}>
                  {project.visualDirectionSummary}
                </p>
              </div>
            )}

            {project.ipNotice && (
              <p
                className="text-[11px] leading-relaxed pt-1"
                style={{color: theme.textMuted}}
              >
                {project.ipNotice}
              </p>
            )}
          </div>

          {/* Actions */}
          <div
            className="mt-6 pt-5 border-t flex flex-wrap items-center gap-3"
            style={{borderColor: theme.borderColor}}
          >
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wide transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: theme.accentColor,
                color: theme.accentTextOnButton,
              }}
            >
              <span>Project Overview</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wide border transition-colors whitespace-nowrap shrink-0"
                style={{
                  borderColor: theme.borderColor,
                  color: theme.textPrimary,
                }}
              >
                <span>{project.externalLabel || 'Visit Project'}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
