import { useState } from "react";
import { Navbar, Button, ThemeToggle } from "@nitrobrain/ui";
import { Brain } from "lucide-react";

export default function Header() {
  const [active, setActive] = useState("dash");

  const items = [
    { id: "dash", label: "Dashboard", href: "#home" },
    { id: "organizations", label: "Organizations", href: "#organizations" },
    { id: "projects", label: "Projects", href: "#projects" }
  ];

  return (
    <div className="fixed inset-x-0 top-4 z-40 mx-auto w-full max-w-5xl px-6 sm:px-10">
      <Navbar
        surface="glass"
        logo={
          <span className="font-bold flex items-center gap-1.5">
            <Brain className="h-4 w-4" /> NitroBrain
          </span>
        }
        items={items}
        activeItemId={active}
        onItemClick={(item) => setActive(item.id)}
        endSlot={<div className="flex items-center gap-1">
          <ThemeToggle size="md" />
          <Button
            size="md"
            onClick={() =>
              window.open(
                "https://github.com/NitroBrain",
                "_blank",
                "noopener,noreferrer"
              )
            }
          >
            Github
          </Button>
        </div>}
      />
    </div>

  );
}
