import type {ProjectClassification} from '../data/projects';

interface ProjectStatusLabelProps {
  status: ProjectClassification;
  accentColor: string;
  borderColor: string;
  backgroundColor?: string;
}

export function ProjectStatusLabel({
  status,
  accentColor,
  borderColor,
  backgroundColor,
}: ProjectStatusLabelProps) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] border whitespace-nowrap shrink-0"
      style={{
        color: accentColor,
        borderColor: borderColor,
        backgroundColor: backgroundColor ?? 'transparent',
      }}
    >
      {status}
    </span>
  );
}
