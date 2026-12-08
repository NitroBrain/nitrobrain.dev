import { Card } from "@nitrobrain/ui";

interface OrgCardProps {
  name: string;
  description: string;
  logo: string;
  url: string;
}

export default function OrgCard({ name, description, logo, url }: OrgCardProps) {
  return (
    <Card
      title={name}
      orientation="horizontal"
      description={description}
      imageUrl={logo}
      className="[&>div:first-child]:min-w-[120px]"
      buttonLabel="Read more"
      onButtonClick={() => window.open(url, "_blank", "noopener,noreferrer")}
    />
  );
}
