import { site } from "@/lib/config";
import { paths, type PathKey } from "@/lib/ecosystem/content";

/** The gold coin. Decorative: the wordmark beside it carries the name. */
export function Coin({ large = false, className = "" }: { large?: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={`eco-coin${large ? " eco-coin--lg" : ""} ${className}`.trim()}>
      MS
    </span>
  );
}

export function Wordmark() {
  return (
    <span className="eco-wordmark">
      Minted<span>Scale</span>
    </span>
  );
}

/**
 * Every "talk to us" control is a real mailto: link carrying `data-contact`.
 * With JavaScript the contact dialog intercepts the click; without it, the
 * visitor's email app still opens with the right subject line.
 */
export function contactHref(path: PathKey): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(paths[path].subject)}`;
}
