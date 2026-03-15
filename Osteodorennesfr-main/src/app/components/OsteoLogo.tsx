interface OsteoLogoProps {
  className?: string;
  variant?: 'hands' | 'spine' | 'wellness';
}

export function OsteoLogo({ className = "w-6 h-6", variant = 'hands' }: OsteoLogoProps) {
  if (variant === 'spine') {
    return (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v20" />
        <circle cx="12" cy="4" r="1.5" fill="currentColor" />
        <circle cx="12" cy="7" r="1.5" fill="currentColor" />
        <circle cx="12" cy="10" r="1.5" fill="currentColor" />
        <circle cx="12" cy="13" r="1.5" fill="currentColor" />
        <circle cx="12" cy="16" r="1.5" fill="currentColor" />
        <circle cx="12" cy="19" r="1.5" fill="currentColor" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 4h6M9 10h6M9 16h6" strokeWidth="1.5" />
      </svg>
    );
  }

  if (variant === 'wellness') {
    return (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12v8.364" strokeWidth="1.5" />
      </svg>
    );
  }

  // hands variant (default)
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 12c0-1.5 1-3 2.5-3.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 12c0-1.5-1-3-2.5-3.5" />
      <ellipse cx="12" cy="12" rx="6" ry="8" strokeWidth="1.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v2M12 18v2" />
      <circle cx="12" cy="12" r="2" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
