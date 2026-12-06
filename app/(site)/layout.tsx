import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PageView } from "@/components/page-view";
import { TouchRing } from "@/components/touch-ring";
import { getContent } from "@/lib/cms";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  const socials = content.socials.filter((item) => item.href.length > 0);

  return (
    <>
      <Header site={content.site} nav={content.nav} />
      {children}
      <Footer
        site={content.site}
        nav={content.nav}
        socials={socials}
        copyrightYear={content.copyrightYear}
      />
      <div className="grain" aria-hidden="true" />
      <TouchRing />
      <PageView />
    </>
  );
}
