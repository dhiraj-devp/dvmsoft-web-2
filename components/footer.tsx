import type { LinkItem, SiteInfo } from "@/lib/cms-types";
import { SocialLinks } from "./social-links";

export function Footer({
  site,
  nav,
  socials,
  copyrightYear,
}: {
  site: SiteInfo;
  nav: LinkItem[];
  socials: LinkItem[];
  copyrightYear: number;
}) {
  return (
    <footer className="border-t border-line">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="/" className="text-sm font-medium tracking-tight">
              {site.name}
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              {site.footerTagline} {site.location}.
            </p>
            <a className="link mt-4 inline-block text-sm" href={site.emailHref}>
              {site.email}
            </a>
          </div>
          <nav className="md:col-span-4" aria-label="Footer">
            <ul className="space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-ink hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <SocialLinks socials={socials} />
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {copyrightYear} {site.legalName}
          </p>
          <p>All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
