import type { Dictionary } from "@/lib/i18n";

export function Process({ t }: { t: Dictionary }) {
  return (
    <section className="sec">
      <h2>{t.process.title}</h2>
      <ol className="path">
        {t.process.steps.map((step) => (
          <li key={step.title}>
            <b>{step.title}</b>
            {step.text}
          </li>
        ))}
      </ol>
    </section>
  );
}
