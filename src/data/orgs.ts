interface IOrganization {
  id: number;
  logo: string;
  name: string;
  description: string;
  url: string;
}

const orgs: IOrganization[] = [
  {
    id: 1,
    logo: "https://github.com/NitroBrain.png",
    name: "NitroBrain",
    description: "Software products and developer tools.",
    url: "https://github.com/NitroBrain",
  },
  {
    id: 2,
    logo: "https://github.com/NitroBrainLabs.png",
    name: "NitroBrainLabs",
    description: "LMS platform for software engineering education.",
    url: "https://github.com/NitroBrainLabs",
  },
  {
    id: 3,
    logo: "https://github.com/NitroScript.png",
    name: "NitroScript",
    description: "Programming language ecosystem.",
    url: "https://github.com/NitroScript",
  },
  {
    id: 4,
    logo: "https://github.com/Nitro-OS.png",
    name: "NitroOS",
    description: "Developer-focused operating system.",
    url: "https://github.com/Nitro-OS",
  },
  {
    id: 5,
    logo: "https://github.com/NitroShell.png",
    name: "NitroShell",
    description: "Modern shell and scripting tools.",
    url: "https://github.com/NitroShell",
  },
  {
    id: 6,
    logo: "https://github.com/NitroUI.png",
    name: "NitroUI",
    description: "UI library and design system.",
    url: "https://github.com/NitroUI",
  },
  {
    id: 7,
    logo: "https://github.com/NitroVerse.png",
    name: "NitroVerse",
    description: "Creative technology and experiments.",
    url: "https://github.com/NitroVerse",
  },
  {
    id: 8,
    logo: "https://github.com/NitroVim.png",
    name: "NitroVim",
    description: "Neovim plugins and configuration.",
    url: "https://github.com/NitroVim",
  },
];

export default orgs;
