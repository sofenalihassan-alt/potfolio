import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Code2,
  Search,
  Monitor,
  PenTool,
  BookOpen,
  PanelsTopLeft,
  Atom,
  Wind,
  Triangle,
  Layers,
  FileCode2,
} from "lucide-react";
import { useState } from "react";
import { CountUp } from "@/components/motion/CountUp";
import { HeroObject } from "@/components/home/HeroObject";
import { SkillServeMockup } from "@/components/home/SkillServeMockup";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { CtaAnchor, CtaLink } from "@/components/site/Cta";
import { ContactInvite } from "@/components/site/ContactInvite";
import { SectionHeading } from "@/components/site/SectionHeading";
import { skillCategories } from "@/data/expertise";
import { milestones } from "@/data/journey";
import { getProject } from "@/data/projects";
import { introDelay } from "@/lib/intro";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Ali Hassan — Building Digital Experiences. Exploring What's Next." },
      {
        name: "description",
        content:
          "Ali Hassan — ICT Apprentice at FFC Port Qasim, freelancer in WordPress, SEO and design, and computing student at Virtual University of Pakistan.",
      },
      { property: "og:title", content: "Ali Hassan — Building Digital Experiences" },
      {
        property: "og:description",
        content:
          "ICT Apprentice, freelancer and computing student building meaningful digital solutions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Home() {
  return (
    <>
      <Hero />
      <Results />
      <FeaturedProject />
      <Services />
      <ExpertisePreview />
      <JourneyPreview />
      <LearningInterests />
      <ContactInvite />
    </>
  );
}

function Hero() {
  const d = introDelay();

  return (
    <section className="portrait-stage relative">
      <motion.div className="portrait-stage-image">
        <HeroObject />
      </motion.div>
      <div className="container-page portrait-stage-inner">
        <motion.div className="portrait-stage-copy relative z-10">
          <Link
            to="/contact"
            className="availability inline-flex items-center gap-3 text-sm font-medium hover:text-gold"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-emerald-400/50 motion-safe:animate-ping" />
              <span className="size-2 rounded-full bg-emerald-400" />
            </span>
            Available for freelance work
          </Link>
          <h1 className="mt-5">
            <span className="hero-name block font-display font-medium">
              Ali <span className="font-serif font-normal italic text-gold">Hassan.</span>
            </span>
            <span className="mt-4 block text-sm text-muted-foreground sm:text-base">
              ICT Apprentice at FFC Port Qasim · Freelancer
            </span>
            <span className="hero-subtitle mt-6 block max-w-lg font-medium">
              <SplitText text="Building Digital Experiences." immediate delay={d} />
              <br />
              <SplitText
                text="Exploring What's Next."
                immediate
                delay={d + 0.1}
                wordClassName="font-serif italic font-normal tracking-normal text-gold"
              />
            </span>
          </h1>

          <motion.p
            className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-base"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d + 0.12, duration: 0.45 }}
          >
            {site.tagline}
          </motion.p>

          <motion.div
            className="hero-actions mt-7 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d + 0.2, duration: 0.45 }}
          >
            <CtaLink to="/projects">Explore My Work</CtaLink>
            <CtaLink to="/contact" variant="glass">
              Let's Connect
            </CtaLink>
            <a
              className="inline-flex items-center gap-2 min-h-11 text-sm text-muted-foreground hover:text-gold sm:ml-2"
              href={site.cv}
              download
            >
              <Download size={16} aria-hidden="true" /> Download CV
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] tracking-[0.3em] text-muted-foreground uppercase lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d + 1.4 }}
        aria-hidden="true"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-hairline">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-gold"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}

function Results() {
  return (
    <section aria-label="DAE academic results" className="border-y border-hairline bg-glass">
      <div className="container-page grid grid-cols-3 py-8 sm:py-12 lg:grid-cols-4 items-center">
        <div className="hidden lg:block">
          <div className="eyebrow text-gold">DAE · CIT</div>
          <p className="mt-2 text-muted-foreground">GCT Bhakkar</p>
        </div>
        {[
          ["1st", "College rank"],
          ["4th", "Board rank"],
          ["94.4%", "DAE marks"],
        ].map(([v, l]) => (
          <div
            key={l}
            className="text-center border-hairline [&+div]:border-l first-of-type:border-0"
          >
            <CountUp value={v!} className="block font-serif text-4xl text-gold sm:text-6xl" />
            <p className="mt-1 text-sm text-muted-foreground sm:text-base">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
const services = [
  {
    icon: PanelsTopLeft,
    title: "WordPress websites",
    copy: "I build responsive pages, set up themes and plugins, and keep your website up to date.",
  },
  {
    icon: Search,
    title: "SEO reviews",
    copy: "I check page titles, content and technical issues, then prioritize fixes that help customers find your site.",
  },
  {
    icon: PenTool,
    title: "Graphic design",
    copy: "I design graphics for websites and social posts that match your brand.",
  },
];
function Services() {
  return (
    <section className="container-page mt-24 sm:mt-32">
      <SectionHeading index="02" eyebrow="Services" title="How I can" accent="help." />
      <div className="mt-10 grid gap-7 md:grid-cols-3">
        {services.map(({ icon: Icon, title, copy }) => (
          <Link
            key={title}
            to="/contact"
            className="group border-t border-hairline py-6 transition-colors hover:border-gold"
          >
            <div className="flex items-center justify-between">
              <Icon className="size-7 text-gold" />
              <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold" />
            </div>
            <h3 className="mt-5 text-2xl">{title}</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">{copy}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
const techIcons: Record<string, typeof Code2> = {
  React: Atom,
  TypeScript: FileCode2,
  "Tailwind CSS": Wind,
  "shadcn/ui": Layers,
  Vercel: Triangle,
};
const skillIcons = [Code2, Search, Monitor, PenTool, BookOpen];
function ExpertisePreview() {
  const [active, setActive] = useState(0);
  const cat = skillCategories[active] ?? skillCategories[0];
  if (!cat) return null;
  return (
    <section className="container-page mt-32 sm:mt-44" aria-labelledby="expertise-title">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          index="03"
          eyebrow="Expertise"
          title="What I bring"
          accent="to the table."
        />
        <Reveal>
          <CtaLink to="/expertise" variant="glass">
            All skills
          </CtaLink>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-12">
        <div
          className="lg:col-span-6"
          role="tablist"
          aria-label="Skill categories"
          id="expertise-title"
        >
          {skillCategories.map((c, i) => {
            const on = i === active;
            const Icon = skillIcons[i] ?? Code2;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="expertise-panel"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group flex w-full items-center gap-5 border-b border-hairline py-5 text-left transition-colors sm:py-6",
                  on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "font-serif text-xl italic transition-colors",
                    on ? "text-gold" : "text-muted-foreground/60",
                  )}
                >
                  <Icon size={23} aria-hidden="true" />
                </span>
                <span className="flex-1 font-display text-2xl font-medium tracking-tight sm:text-4xl">
                  {c.title}
                </span>
                <motion.span
                  animate={{ rotate: on ? 0 : -45, opacity: on ? 1 : 0.4 }}
                  transition={{ duration: 0.4 }}
                >
                  <ArrowUpRight className={cn("size-6", on && "text-gold")} aria-hidden="true" />
                </motion.span>
              </button>
            );
          })}
        </div>

        <div
          className="lg:col-span-6 lg:pl-8"
          id="expertise-panel"
          role="tabpanel"
          aria-live="polite"
        >
          <div className="glass-lens relative min-h-[22rem] overflow-hidden rounded-lg p-7 sm:p-10 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-serif text-7xl leading-none italic text-gold/80">{cat.letter}</p>
                <p className="mt-6 text-lg leading-relaxed">{cat.intro}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {cat.skills.map((s, i) => (
                    <motion.li
                      key={s.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.05 * i }}
                      className="border-b border-hairline py-2 pr-4 text-sm"
                    >
                      {s.name}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedProject() {
  const project = getProject("skill-serve");
  if (!project) return null;
  return (
    <section
      className="featured-band relative border-b border-hairline py-16 sm:py-24"
      aria-label="Featured project"
    >
      <div className="container-page">
        <SectionHeading
          index="01"
          eyebrow="Featured project"
          title="Skill Serve —"
          accent="skilled help, closer to home."
          intro={project.summary}
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7" y={50}>
            <motion.div
              whileHover={{ rotateX: 2, rotateY: -3 }}
              transition={{ type: "spring", stiffness: 120, damping: 15 }}
              className="[perspective:1200px]"
            >
              <SkillServeMockup />
            </motion.div>
          </Reveal>
          <div className="lg:col-span-5">
            <Stagger as="ul" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {project.features.slice(0, 6).map((f) => (
                <StaggerItem
                  as="li"
                  key={f}
                  className="flex items-start gap-3 border-b border-hairline pb-3 text-sm"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  {f}
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.1}>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((t) => {
                  const Icon = techIcons[t] ?? Code2;
                  return (
                    <span
                      key={t}
                      className="inline-flex items-center gap-2 rounded-full bg-glass px-3 py-1.5 text-sm text-muted-foreground"
                    >
                      <Icon size={15} className="text-gold" aria-hidden="true" />
                      {t}
                    </span>
                  );
                })}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-display text-sm font-medium text-primary-foreground transition-colors hover:bg-gold-soft"
                >
                  Case study <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                {project.liveUrl && <CtaAnchor href={project.liveUrl}>Visit live site</CtaAnchor>}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function JourneyPreview() {
  return (
    <section className="container-page mt-32 sm:mt-44" aria-label="Journey">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          index="04"
          eyebrow="Journey"
          title="From the classroom"
          accent="to the workplace."
        />
        <Reveal>
          <CtaLink to="/experience" variant="glass">
            Full experience
          </CtaLink>
        </Reveal>
      </div>
      <Stagger
        as="ol"
        className="journey-index relative mt-16 grid gap-0 md:grid-cols-2 xl:grid-cols-4"
      >
        <div
          className="hairline-x absolute top-[1.15rem] right-0 left-0 hidden xl:block"
          aria-hidden="true"
        />
        {milestones.map((m, i) => (
          <StaggerItem as="li" key={m.id} className="relative">
            <div className="relative z-10 flex items-center gap-3">
              <span
                className={cn(
                  "grid size-9 place-items-center rounded-full border font-display text-xs",
                  m.status === "Current"
                    ? "border-gold bg-gold text-primary-foreground"
                    : "border-hairline bg-background text-gold",
                )}
              >
                0{i + 1}
              </span>
              <span className="eyebrow text-[0.62rem]">{m.status}</span>
            </div>
            <div className="mt-6 border-t border-hairline py-7 pr-6 transition-colors duration-500 hover:border-gold">
              <p className="text-xs text-gold">{m.kind}</p>
              <h3 className="mt-2 text-xl leading-snug font-medium">{m.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {m.org}
                {m.place ? `, ${m.place}` : ""}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function LearningInterests() {
  const items = [
    { label: "React & TypeScript", stage: "Learning now" },
    { label: "Software engineering", stage: "Learning now" },
    { label: "Artificial intelligence", stage: "Exploring" },
    { label: "Cybersecurity", stage: "Exploring" },
    { label: "Ethical hacking", stage: "Exploring" },
    { label: "Modern IT infrastructure", stage: "Growing" },
  ];
  return (
    <section className="container-page mt-32 sm:mt-44" aria-label="Learning interests">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            index="05"
            eyebrow="Always learning"
            title="Curious about"
            accent="what's next."
            intro="I'm honest about where I am: these are areas I'm actively studying and exploring, not titles I claim. Learning in public keeps me accountable."
          />
          <Reveal delay={0.2} className="mt-8">
            <CtaLink to="/learning" variant="glass">
              Learning roadmap
            </CtaLink>
          </Reveal>
        </div>
        <Stagger as="ul" className="learning-index grid content-start lg:col-span-7">
          {items.map((it, i) => (
            <StaggerItem as="li" key={it.label}>
              <motion.div
                whileHover={{ y: -4 }}
                className={cn(
                  "group relative grid h-full items-center gap-3 border-b border-hairline py-6 pr-8 transition-colors duration-500 hover:border-gold/40 sm:grid-cols-[1fr_auto]",
                )}
              >
                <span className="font-display text-xl font-medium transition-transform duration-500 group-hover:translate-x-2 sm:text-2xl">
                  {it.label}
                </span>
                <span className="text-xs text-gold">{it.stage}</span>
                <span className="absolute top-1 right-0 font-serif text-xs italic text-muted-foreground/60">
                  0{i + 1}
                </span>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
