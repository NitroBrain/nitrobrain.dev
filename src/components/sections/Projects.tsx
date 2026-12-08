import { Badge, Card } from "@nitrobrain/ui";
import {
  Boxes,
  Github,
  Globe,
  GraduationCap,
  Monitor,
  SquareTerminal,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import repos from "../../data/repos";

const icons: Record<string, LucideIcon> = {
  NitroVim: Terminal,
  NitroHttp: Globe,
  NitroShell: SquareTerminal,
  NitroOS: Monitor,
  "NitroBrain Labs": GraduationCap,
};

type Repo = (typeof repos)[number];

function ProjectCard({ repo, index }: { repo: Repo; index: number }) {
  const Icon = icons[repo.name] ?? Boxes;

  return (
    <Card
      title={repo.name}
      eyebrow={String(index + 1).padStart(2, "0")}
      icon={<Icon className="h-4 w-4" />}
      description={repo.description}
      buttonLabel="View repository"
      onButtonClick={() =>
        window.open(repo.repo_url, "_blank", "noopener,noreferrer")
      }
    />
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="px-6 sm:px-10 max-w-5xl mx-auto py-20"
    >
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-fg-subtle">
            Repositories
          </p>
          <h2 className="font-mono text-3xl font-semibold tracking-tight text-fg">
            Projects
          </h2>
        </div>
        <Badge variant="neutral">{repos.length} projects</Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {repos.map((repo, index) => (
          <ProjectCard key={repo.name} repo={repo} index={index} />
        ))}

        <Card
          title="All repositories"
          eyebrow="Community"
          icon={<Github className="h-4 w-4" />}
          description="Browse the full NitroBrain ecosystem, experiments, and libraries on GitHub."
          buttonLabel="Open GitHub"
          variant="outlined"
          onButtonClick={() =>
            window.open(
              "https://github.com/NitroBrain",
              "_blank",
              "noopener,noreferrer"
            )
          }
        />
      </div>
    </section>
  );
}
