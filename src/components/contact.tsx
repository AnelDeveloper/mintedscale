import { team } from "@/lib/config";
import type { Dictionary } from "@/lib/i18n";
import { BookingForm } from "./booking-form";
import { Icon } from "./icons";
import { TeamReveal } from "./team-reveal";

const CREW = ["design", "research", "testing"] as const;
const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function Contact({ t }: { t: Dictionary }) {
  return (
    <section className="sec" id="contact">
      <div className="end">
        <h2>{t.contact.title}</h2>
        <TeamReveal>
          {team.map((person, i) => (
            <figure style={order(i)} key={person.id}>
              <img src={person.photo} alt="" loading="lazy" />
              <b>{person.name}</b>
              <span>{t.contact.roles[person.id]}</span>
            </figure>
          ))}
          <figure className="more" style={order(team.length)}>
            <ul className="crew">
              {CREW.map((area) => (
                <li key={area}>
                  <span className="chip">
                    <Icon name={`crew-${area}`} />
                  </span>
                  {t.contact.crew[area]}
                </li>
              ))}
            </ul>
            <b>{t.contact.crewTitle}</b>
          </figure>
        </TeamReveal>
      </div>
      <BookingForm t={t} />
    </section>
  );
}
