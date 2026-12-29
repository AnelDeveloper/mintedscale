import { site } from "@/lib/config";
import { LogoMark } from "./icons";

export function SiteFooter() {
  return (
    <footer className="foot">
      <span className="logo">
        <LogoMark />
        {site.name}
      </span>
      <div>
        <a href={site.instagram} target="_blank" rel="noopener">
          Instagram
        </a>
        <a href={site.tiktok} target="_blank" rel="noopener">
          TikTok
        </a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </footer>
  );
}
