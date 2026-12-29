"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/i18n";
import { Icon, type IconName } from "./icons";

const ROW_ICONS: [IconName, IconName][] = [
  ["tiktok", "instagram"],
  ["web", "phone"],
  ["dash", "chat"],
];
const BRAND_CLASS: Partial<Record<IconName, string>> = { tiktok: "tt", instagram: "ig" };

export function Hero({ t }: { t: Dictionary }) {
  const [lit, setLit] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => setLit((n) => (n + 1) % ROW_ICONS.length), 2600);
    return () => clearInterval(timer.current);
  }, []);

  // Once someone points at a row it stays theirs; the rotation does not resume.
  const hold = (n: number) => {
    clearInterval(timer.current);
    setLit(n);
  };

  return (
    <>
      <h1>{t.hero.headline}</h1>
      <div className="rows">
        {t.hero.rows.map((row, n) => (
          <button
            key={row.title}
            type="button"
            className={`row${n === lit ? " on" : ""}`}
            onPointerEnter={() => hold(n)}
            onFocus={() => hold(n)}
            onClick={() => document.getElementById(`d${n}`)?.scrollIntoView()}
          >
            {ROW_ICONS[n].map((name, i) => (
              <Fragment key={name}>
                {i > 0 ? <span className="op">+</span> : null}
                <span className="tile">
                  <Icon name={name} className={BRAND_CLASS[name]} />
                </span>
              </Fragment>
            ))}
            <span className="op eq">=</span>
            <span className="out">
              <b>{row.title}</b>
              <span>{row.detail}</span>
            </span>
          </button>
        ))}
      </div>
    </>
  );
}
