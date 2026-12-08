import { Footer } from "@nitrobrain/ui";
import { Github, Twitter, Linkedin } from "lucide-react";

export default function FooterComponent() {
  const sections = [
    {
      title: "Ecosystem",
      links: [
        { label: "Organizations", href: "#organizations" },
        { label: "Projects", href: "#projects" },
        {
          label: "NitroBrain Labs",
          href: "https://labs.nitrobrain.dev",
          external: true,
        },
        {
          label: "NitroUI",
          href: "https://github.com/NitroUI",
          external: true,
        },
      ],
    },
    {
      title: "Projects",
      links: [
        {
          label: "NitroVim",
          href: "https://github.com/NitroBrain/nitrovim",
          external: true,
        },
        {
          label: "NitroHTTP",
          href: "https://github.com/NitroBrain/nitrohttp",
          external: true,
        },
        {
          label: "NitroShell",
          href: "https://github.com/NitroBrain/nitroshell",
          external: true,
        },
        {
          label: "NitroOS",
          href: "https://github.com/Nitro-OS/NitroHypr",
          external: true,
        },
      ],
    },
    {
      title: "Resources",
      links: [
        {
          label: "GitHub",
          href: "https://github.com/NitroBrain",
          external: true,
        },
        {
          label: "Discussions",
          href: "https://github.com/orgs/NitroBrain/discussions",
          external: true,
        },
        {
          label: "Open Source Guide",
          href: "https://opensource.guide",
          external: true,
        },
        {
          label: "License",
          href: "https://opensource.org/license/mit",
          external: true,
        },
      ],
    },
  ];

  const socials = [
    { label: "GitHub", href: "https://github.com/NitroBrain", icon: <Github className="h-4 w-4" /> },
    { label: "Twitter", href: "https://x.com/nitrobrain_dev", icon: <Twitter className="h-4 w-4" /> },
    { label: "Linkedin", href: "https://www.linkedin.com/company/nitrobrain/", icon: <Linkedin className="h-4 w-4" /> }
  ];

  return (
    <div className="footer-static-links max-w-5xl mx-auto px-6 sm:px-10 py-3">
      <Footer
        brand="NitroBrain"
        description="An open-source software ecosystem building developer tools, libraries, learning platforms, and digital experiences."
        sections={sections}
        socials={socials}
        status={{ label: "Open source", variant: "success" }}
        copyright={
          (<>© 2026 NitroBrain. All rights reserved. Built with{" "}
            <a
              href="https://github.com/NitroUI/NitroUI"
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg-muted underline decoration-line-strong underline-offset-2 transition-colors hover:text-fg"
            >
              NitroUI
            </a>
            .</>) as unknown as string
        }
      />
    </div>
  );
}
