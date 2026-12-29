import { clients, partners } from "@/lib/config";
import type { Dictionary } from "@/lib/i18n";

const external = { target: "_blank", rel: "noopener" };

export function Clients({ t }: { t: Dictionary }) {
  return (
    <section className="sec" id="clients">
      <h2>{t.clients.title}</h2>
      <div className="people">
        {partners.map((p) => (
          <div className={p.key} key={p.key}>
            <a className="ph" href={p.href} {...external} tabIndex={-1} aria-hidden="true">
              <img src={p.photo} alt="" loading="lazy" />
            </a>
            <p className="name">{p.name}</p>
            <a className="app" href={p.href} {...external}>
              <img src={p.icon} alt="" loading="lazy" />
              <span>
                <b>{p.app}</b>
                <u>{t.clients.openApp}</u>
              </span>
            </a>
          </div>
        ))}
      </div>
      <div className="firms">
        {clients.map((c) => (
          <a href={c.href} {...external} key={c.key}>
            <div className={`lg${c.logoFill ? " full" : ""}`}>
              <img src={c.logo} alt="" loading="lazy" />
            </div>
            <b>{c.label}</b>
            <span>{t.clients.built[c.key]}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
