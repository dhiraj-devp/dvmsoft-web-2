import type { LinkItem } from "@/lib/cms-types";

const icons: Record<string, React.ReactNode> = {
  LinkedIn: (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M3.4 6.2H1.2V14h2.2V6.2ZM2.3 1.4A1.3 1.3 0 1 0 2.3 4a1.3 1.3 0 0 0 0-2.6ZM14.8 14h-2.2v-4.1c0-1.2-.5-2-1.6-2s-1.7.7-1.7 2V14H7.1V6.2h2.1v1.1c.4-.7 1.3-1.3 2.7-1.3 2 0 2.9 1.3 2.9 3.7V14Z" />
    </svg>
  ),
  Instagram: (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="12" height="12" rx="3.2" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="8" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="11.4" cy="4.6" r="0.7" fill="currentColor" />
    </svg>
  ),
  X: (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M11.8 1.8h2.1L9.4 7.1 15 14.2h-3.2L8.2 9.8l-3.3 4.4H2.8l4.8-5.6L1.4 1.8h3.3l2.3 3.9 4.8-3.9Zm-.7 11.1h1.2L5 3h-1.2l7.3 9.9Z" />
    </svg>
  ),
  GitHub: (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 1.2A6.8 6.8 0 0 0 5.7 14.5c.3.1.4-.1.4-.3v-1.2c-1.8.4-2.2-.8-2.2-.8-.3-.7-.7-.9-.7-.9-.6-.4 0-.4 0-.4.6 0 1 .6 1 .6.6 1 1.5.7 1.9.5.1-.4.2-.7.4-.9-1.5-.2-3-.7-3-3.2 0-.7.3-1.3.7-1.7-.1-.2-.3-.9.1-1.8 0 0 .6-.2 1.9.7a6.5 6.5 0 0 1 3.4 0c1.3-.9 1.9-.7 1.9-.7.4.9.2 1.6.1 1.8.4.4.7 1 .7 1.7 0 2.5-1.6 3-3.1 3.2.2.2.5.6.5 1.3v1.9c0 .2.1.4.4.3A6.8 6.8 0 0 0 8 1.2Z" />
    </svg>
  ),
};

export function SocialLinks({ socials, className = "" }: { socials: LinkItem[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {socials.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-surface-2"
          >
            {icons[item.label]}
          </a>
        </li>
      ))}
    </ul>
  );
}
