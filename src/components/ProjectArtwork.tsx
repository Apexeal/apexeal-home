import {useState} from 'react';
import type {ProjectTheme} from '../data/projects';

interface ProjectArtworkProps {
  src: string;
  alt: string;
  title: string;
  theme: ProjectTheme;
  className?: string;
}

export function ProjectArtwork({
  src,
  alt,
  title,
  theme,
  className = '',
}: ProjectArtworkProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
        style={{
          background: `radial-gradient(circle at 30% 25%, ${theme.accentColor}24, ${theme.surfaceSecondary} 70%)`,
          color: theme.textPrimary,
          borderBottom: `1px solid ${theme.borderColor}`,
        }}
      >
        <span
          className="font-display text-lg tracking-wider"
          style={{color: theme.accentColor}}
        >
          {title}
        </span>
        <span
          className="mt-2 text-xs"
          style={{color: theme.textMuted}}
        >
          Visual Identity Showcase
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
