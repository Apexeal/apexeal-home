interface ProjectIdentityMarkProps {
  slug: string;
  accentColor: string;
  borderColor: string;
}

/**
 * Clean geometric domain marks replacing photographic/AI project imagery
 * while preserving each project's individual visual identity.
 */
export function ProjectIdentityMark({
  slug,
  accentColor,
  borderColor,
}: ProjectIdentityMarkProps) {
  if (slug === 'hashrate') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 120 48"
        className="w-28 h-11 shrink-0"
        fill="none"
      >
        <rect
          x="1"
          y="1"
          width="118"
          height="46"
          stroke={borderColor}
          strokeWidth="1"
        />
        <path
          d="M12 16 L20 24 L12 32 M26 32 H42"
          stroke={accentColor}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <path
          d="M58 32 L68 24 L78 27 L92 14 L106 18"
          stroke={accentColor}
          strokeWidth="1.5"
          strokeOpacity="0.85"
        />
        <line x1="58" y1="36" x2="106" y2="36" stroke={borderColor} strokeWidth="1" />
      </svg>
    );
  }

  if (slug === 'antideck') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 120 48"
        className="w-28 h-11 shrink-0"
        fill="none"
      >
        <rect
          x="42"
          y="8"
          width="24"
          height="32"
          stroke={borderColor}
          strokeWidth="1.25"
          transform="rotate(-8 54 24)"
        />
        <rect
          x="52"
          y="8"
          width="24"
          height="32"
          stroke={accentColor}
          strokeOpacity="0.6"
          strokeWidth="1.25"
        />
        <rect
          x="62"
          y="8"
          width="24"
          height="32"
          stroke={accentColor}
          strokeWidth="1.5"
          transform="rotate(8 74 24)"
        />
      </svg>
    );
  }

  if (slug === 'neoforge') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 120 48"
        className="w-28 h-11 shrink-0"
        fill="none"
      >
        <polygon
          points="60,5 78,15 78,33 60,43 42,33 42,15"
          stroke={accentColor}
          strokeWidth="1.5"
        />
        <polygon
          points="60,12 71,18 71,30 60,36 49,30 49,18"
          stroke={borderColor}
          strokeWidth="1.2"
        />
        <line x1="22" y1="24" x2="36" y2="24" stroke={accentColor} strokeWidth="1.25" />
        <line x1="84" y1="24" x2="98" y2="24" stroke={accentColor} strokeWidth="1.25" />
      </svg>
    );
  }

  if (slug === 'kyreo') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 120 48"
        className="w-28 h-11 shrink-0"
        fill="none"
      >
        <rect
          x="18"
          y="8"
          width="84"
          height="32"
          rx="4"
          stroke={borderColor}
          strokeWidth="1.4"
        />
        <rect
          x="42"
          y="13"
          width="36"
          height="22"
          stroke={accentColor}
          strokeWidth="1.4"
        />
        <path
          d="M27 24 H35 M31 20 V28"
          stroke={accentColor}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <circle cx="88" cy="21" r="2.2" stroke={accentColor} strokeWidth="1.4" />
        <circle cx="94" cy="27" r="2.2" stroke={accentColor} strokeWidth="1.4" />
      </svg>
    );
  }

  return null;
}
