import { Contact } from "@/components/contact";
import { Cta } from "@/components/cta";
import { Hero } from "@/components/hero";
import { Proof } from "@/components/proof";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";
import { Work } from "@/components/work";
import { getContent, publishedProjects, publishedServices } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getContent();
  const [services, projects] = await Promise.all([publishedServices(), publishedProjects()]);

  return (
    <main>
      <Hero hero={content.hero} projects={projects} />
      <Proof industries={content.industries} stack={content.stack} />
      <Services services={services} process={content.process} />
      <Work projects={projects} />
      <Testimonials testimonials={content.testimonials} />
      <Cta cta={content.cta} />
      <Contact site={content.site} />
    </main>
  );
}
