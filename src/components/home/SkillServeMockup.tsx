import desktop from "@/assets/skillserve-desktop.jpg";
import mobile from "@/assets/skillserve-mobile.jpg";
import { cn } from "@/lib/utils";

export function SkillServeMockup({ className }: { className?: string | undefined }) {
  return (
    <div className={cn("relative isolate group pt-[2%] pb-[6%]", className)}>
      <div className="absolute -inset-4 -z-10 bg-[radial-gradient(ellipse,#d6b36a21,transparent_70%)]" />
      <div className="w-[91%] overflow-hidden rounded-xl border border-white/20 bg-[#1c1c22] shadow-2xl motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1">
        <div
          className="flex items-center gap-1.5 px-3 py-2 text-[11px] text-muted-foreground"
          aria-hidden="true"
        >
          <span className="size-1.5 rounded-full bg-gold" />
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="mx-auto pr-9">skillserve.store</span>
        </div>
        <img
          src={desktop}
          alt="Skill Serve desktop search for nearby professionals"
          loading="lazy"
          width="1360"
          height="850"
          className="w-full"
        />
      </div>
      <img
        src={mobile}
        alt="Skill Serve mobile search and navigation"
        loading="lazy"
        width="390"
        height="844"
        className="absolute bottom-0 right-0 w-[24%] rounded-[12%/6%] border-[3px] border-[#17171a] shadow-2xl ring-1 ring-white/25 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-3"
      />
    </div>
  );
}
