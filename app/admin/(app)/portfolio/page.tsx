import { getContent } from "@/lib/cms";
import { publishedProjectsFrom } from "@/lib/portfolio";
import { PortfolioEditor } from "@/components/admin/portfolio-editor";

export const dynamic = "force-dynamic";

export default async function PortfolioAdminPage() {
  const { projects } = await getContent();
  const live = publishedProjectsFrom(projects).length;

  return (
    <div>
      <PortfolioEditor projects={projects} live={live} />
    </div>
  );
}
