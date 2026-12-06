import type { ProjectItem } from "@/lib/cms-types";
import { ProjectFrame } from "./project-frame";

export function ProjectCover({
  project,
  className = "relative aspect-[16/10] overflow-hidden bg-canvas",
}: {
  project: Pick<ProjectItem, "frame" | "imageUrl" | "name">;
  className?: string;
}) {
  return (
    <div className={className}>
      {project.imageUrl ? (
        <img src={project.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <ProjectFrame kind={project.frame} />
      )}
    </div>
  );
}
