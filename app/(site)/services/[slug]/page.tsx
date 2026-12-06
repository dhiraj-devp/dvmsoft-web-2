import { ServicePageView } from "@/components/service-page";
import { getContent, getServiceBySlug, publishedServices } from "@/lib/cms";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [service, content] = await Promise.all([getServiceBySlug(slug), getContent()]);
  if (!service) return {};
  return {
    title: `${service.title} — ${content.site.name}`,
    description: service.lede,
  };
}

export default async function ServiceRoute({ params }: Props) {
  const { slug } = await params;
  const [service, others, content] = await Promise.all([
    getServiceBySlug(slug),
    publishedServices(),
    getContent(),
  ]);
  if (!service) notFound();

  return (
    <ServicePageView
      service={service}
      others={others.filter((item) => item.slug !== service.slug)}
      site={content.site}
    />
  );
}
