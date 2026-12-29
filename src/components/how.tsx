import type { CSSProperties } from "react";
import { teaserCues, wireframe } from "@/lib/demo-cues";
import type { Dictionary } from "@/lib/i18n";
import { Demo } from "./demo";
import { Icon } from "./icons";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

export function How({ t }: { t: Dictionary }) {
  const { video, app, chat } = t.how;

  return (
    <section className="sec" id="how">
      <h2>{t.how.title}</h2>

      <Demo id="d0" title={video.title} steps={video.steps} overlay="teaser">
        <div className="phone">
          <div className="scr">
            <video
              className="cut"
              src="/demo/teaser.mp4"
              poster="/demo/teaser.jpg"
              muted
              loop
              playsInline
              preload="none"
              aria-label={video.label}
            />
            <StatusBar />
          </div>
        </div>
        <div className="side">
          <div className="info" aria-hidden="true">
            <ul className="tags">
              {(["cut", "detail", "motion", "text"] as const).map((key) => (
                <li className="tag" data-k={key} key={key}>
                  <i />
                  {video.tags[key]}
                </li>
              ))}
            </ul>
            <p className="typed">
              <span />
            </p>
          </div>
          <div className="tl" aria-hidden="true">
            <div className="bs">
              <Tracks />
            </div>
            <div className="fl">
              <Tracks />
            </div>
            <b className="pl" />
          </div>
          <div className="post">
            <span className="tile">
              <Icon name="tiktok" className="tt" />
            </span>
            <span className="tile">
              <Icon name="instagram" className="ig" />
            </span>
          </div>
        </div>
      </Demo>

      <Demo id="d1" title={app.title} steps={app.steps} overlay="app">
        <div className="phone">
          <div className="scr mob">
            <StatusBar />
            <div className="view">
              <Wireframe />
              <video
                className="live"
                src="/demo/app.mp4"
                poster="/demo/app.jpg"
                data-start-poster="/demo/app-start.jpg"
                muted
                loop
                playsInline
                preload="none"
                aria-label={app.label}
              />
            </div>
          </div>
        </div>
        <div className="pins" aria-hidden="true">
          {[141, 283, 439, 564].map((y, i) => (
            <span className={`tag pin w ${i % 2 ? "r" : "l"}`} style={vars({ "--y": y, "--i": i })} key={y}>
              <i />
              {app.sketchTags[i]}
            </span>
          ))}
          {(
            [
              ["login", 250, 190],
              ["academy", 250, 330],
              ["program", 520, 470],
              ["shop", 520, 610],
            ] as const
          ).map(([key, y, mobileY], i) => (
            <span
              className={`tag pin s ${i % 2 ? "r" : "l"}`}
              data-k={key}
              style={vars({ "--y": y, "--my": mobileY })}
              key={key}
            >
              <i />
              {app.tags[key]}
            </span>
          ))}
        </div>
      </Demo>

      <Demo id="d2" title={chat.title} steps={chat.steps} note={chat.note}>
        <div className="chat">
          <p>{chat.messages[0]}</p>
          <p className="ai a2">{chat.messages[1]}</p>
          <p className="a3">{chat.messages[2]}</p>
          <p className="ai a3">{chat.messages[3]}</p>
        </div>
        <div className="cal">
          <b>{chat.day}</b>
          {["09", "10", "11", "12", "13", "14"].map((hour) => (
            <div key={hour}>
              {hour}
              <i className={hour === "10" ? "bk" : undefined}>{hour === "10" ? chat.booked : null}</i>
            </div>
          ))}
        </div>
      </Demo>
    </section>
  );
}

function StatusBar() {
  return (
    <i className="sb" aria-hidden="true">
      <b>9:41</b>
      <u />
    </i>
  );
}

/** The teaser as an edit timeline: its clips above, its titles below. */
function Tracks() {
  const { duration, clips = [], titles = [] } = teaserCues;
  const pct = (n: number) => `${Math.round((n / duration) * 1000) / 10}%`;
  const edges = [0, ...clips, duration];

  return (
    <>
      <div className="trk v">
        {edges.slice(1).map((end, i) => (
          <i key={end} style={{ left: pct(edges[i]), width: pct(end - edges[i]) }} />
        ))}
      </div>
      <div className="trk c">
        {titles.map(([from, to]) => (
          <i key={from} style={{ left: pct(from), width: pct(to - from) }} />
        ))}
      </div>
    </>
  );
}

function Wireframe() {
  return (
    <svg className="wf" viewBox="0 0 390 800" aria-hidden="true">
      <defs>
        <radialGradient id="pg" cx="1" cy="-.06" r=".64">
          <stop stopColor="#2e1858" />
          <stop offset=".45" stopColor="#1d0f33" stopOpacity=".8" />
          <stop offset="1" stopColor="#1d0f33" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect className="gl" width="390" height="800" fill="url(#pg)" />
      {wireframe.map(([x, y, width, height, rx, fill, stroke], i) => (
        <rect
          className="w"
          pathLength={1}
          key={i}
          {...{ x, y, width, height, rx }}
          style={vars({ "--i": i, "--c": fill, ...(stroke ? { "--k": stroke } : {}) })}
        />
      ))}
    </svg>
  );
}
