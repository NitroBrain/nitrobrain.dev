import { Badge, Button, InfoCard, NumberTicker } from "@nitrobrain/ui";
import { ArrowRight, Github, Rocket } from "lucide-react";
import orgs from "../../data/orgs";
import repos from "../../data/repos";

const stats = [
  { value: orgs.length, label: "Organizations" },
  { value: repos.length, label: "Projects" },
  { value: 100, label: "Open source", suffix: "%" },
];

export default function Hero() {
  return (
    <section id="home" className="px-6 sm:px-10 max-w-5xl mx-auto pt-24 pb-20">
      <InfoCard
        badgeLabel="NitroBrain - Software Ecosystem"
        badgeIcon={<Rocket className="h-3.5 w-3.5" />}
        title="Building software, creating ecosystems."
        description="NitroBrain is a software development company building modern products, developer tools, educational platforms, open-source libraries, and digital experiences. We create technology that empowers developers, businesses, and learners worldwide."
        className="[&_h1]:font-mono [&_h1]:tracking-tight"
      />

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button
          size="lg"
          onClick={() =>
            document
              .getElementById("projects")
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        >
          Explore ecosystem
          <ArrowRight className="h-4 w-4" />
        </Button>

        <Button
          size="lg"
          variant="white"
          appearance="outlined"
          onClick={() =>
            window.open(
              "https://github.com/NitroBrain",
              "_blank",
              "noopener,noreferrer"
            )
          }
        >
          <Github className="h-4 w-4" />
          View on GitHub
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <NumberTicker
            key={stat.label}
            value={stat.value}
            label={stat.label}
            suffix={stat.suffix}
          />
        ))}
      </div>
    </section>
  );
}
