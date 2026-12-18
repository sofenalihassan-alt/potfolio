import screenshot from "@/assets/portfolio.jpg";
import { Code2, Plus } from "lucide-react";
import type { Project } from "@/data/projects";
import { SkillServeMockup } from "./SkillServeMockup";
import { cn } from "@/lib/utils";

/** Visual preview for a project card. Published projects use local screenshots. */
export function ProjectPreview({
  project,
  className,
}: {
  project: Project;
  className?: string | undefined;
}) {
  if (project.preview === "skillserve") {
    return <SkillServeMockup className={className} />;
  }
  if (project.preview === "portfolio") {
    return (
      <img
        src={screenshot}
        width="1440"
        height="900"
        alt="Ali Hassan portfolio homepage with portrait and freelance availability"
        loading="lazy"
        className={cn("w-full rounded-xl border border-hairline", className)}
      />
    );
  }
  return (
    <div
      className={cn(
        "relative grid aspect-[16/10] place-items-center overflow-hidden rounded-2xl border border-dashed border-hairline bg-[repeating-linear-gradient(135deg,oklch(1_0_0/3%)_0_12px,transparent_12px_24px)]",
        className,
      )}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-2 text-muted-foreground">
        <span className="grid size-12 place-items-center rounded-full border border-dashed border-gold/50 text-gold">
          <Plus className="size-5" />
        </span>
        <span className="flex items-center gap-1.5 text-xs">
          <Code2 className="size-3.5" /> Preview coming soon
        </span>
      </div>
    </div>
  );
}
