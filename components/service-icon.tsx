export function ServiceIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    "Web Development": (
      <>
        <rect x="3" y="4" width="10" height="8" rx="1.2" />
        <path d="M6 12.5h4" />
      </>
    ),
    "App Development": (
      <>
        <rect x="5" y="2.5" width="6" height="11" rx="1.2" />
        <path d="M7.2 11.2h1.6" />
      </>
    ),
    "UI/UX Design": (
      <>
        <path d="M3 12.5 9.2 3.4a1 1 0 0 1 1.6 0L13 6.2" />
        <path d="M3 12.5h3.2" />
      </>
    ),
    "AI Solutions": (
      <>
        <path d="M8 2.5v2.2M8 11.3v2.2M2.5 8h2.2M11.3 8h2.2" />
        <circle cx="8" cy="8" r="2.1" />
      </>
    ),
    Cloud: <path d="M4.2 11.2h6.4a2.3 2.3 0 0 0 .3-4.6 3 3 0 0 0-5.7 1.1 1.8 1.8 0 0 0-1 3.5Z" />,
    "API Development": (
      <>
        <path d="M6 5.2 3.2 8 6 10.8" />
        <path d="M10 5.2 12.8 8 10 10.8" />
      </>
    ),
    "SaaS Products": (
      <>
        <path d="M3 10.5 8 13l5-2.5" />
        <path d="M3 8 8 10.5 13 8" />
        <path d="M3 5.5 8 8l5-2.5L8 3 3 5.5Z" />
      </>
    ),
    "E-commerce": (
      <>
        <path d="M3.5 5.2h9l-.8 6.2H4.6L3.5 5.2Z" />
        <path d="M6 5.2V4.2a2 2 0 0 1 4 0v1" />
      </>
    ),
  };

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        {paths[name]}
      </g>
    </svg>
  );
}
