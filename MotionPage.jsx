import React, { useState } from "react";
import { Button, Switch, JumpLink } from "./src/index.tsx";
import { durations, easings, points } from "./motion-scale";
import guide from "./motion-guide.json";
import "./motion-page.css";

function Track({ active, duration, ease, slow = false }) {
  return (
    <div
      className="mp-track"
      aria-hidden="true"
      style={{
        "--mp-duration":
          "calc(var(--tzen-duration-" +
          duration +
          ") * " +
          (slow ? 4 : 1) +
          ")",
        "--mp-curve": "var(--tzen-ease-" + ease + ")",
      }}
    >
      <span data-active={active} />
    </div>
  );
}
function Curve({ value }) {
  const [x, y, u, v] = points(value);
  return (
    <svg width="58" height="36" viewBox="-2 -2 64 40" aria-hidden="true">
      <path
        d="M0 0V36H60 M0 36L60 0"
        stroke="currentColor"
        opacity=".17"
        fill="none"
      />
      <path
        d={`M0 36C${60 * x} ${36 - 36 * y} ${60 * u} ${36 - 36 * v} 60 0`}
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}
function Scale({ duration = false }) {
  const [active, set] = useState(false);
  const title = duration ? "Duration" : "Easing";
  return (
    <section>
      <div className="mp-head">
        <h2>{title}</h2>
        <Button
          variant="quiet"
          aria-label={"Compare " + title}
          onClick={() => set(!active)}
        >
          Compare {active ? "←" : "→"}
        </Button>
      </div>
      <p>
        {duration
          ? "How long should the change take? Compare the five durations with Ease Out."
          : "When should the change be most visible? Each dot travels for 160 ms. Read the curve from left to right as time passes."}
      </p>
      {(duration ? durations : easings).map(
        ({ id, name, value, token, usage }) => (
          <div key={id} className="mp-item">
            <div>
              <strong>{name}</strong> {duration && <small>{value}</small>}
              <code>{token}</code>
              {!duration && <code>{value}</code>}
            </div>
            <div className="mp-preview">
              {!duration && <Curve value={value} />}
              <Track
                active={active}
                duration={duration ? id : "default"}
                ease={duration ? "out" : id}
              />
            </div>
            <span>{usage}</span>
          </div>
        ),
      )}
    </section>
  );
}
export default function MotionPage() {
  const [on, set] = useState(false);
  const [slow, slowDown] = useState(false);
  return (
    <article className="mp">
      <h1>Motion</h1>
      <p>
        Start with the change someone needs to notice. A switch can acknowledge
        a tap right away and still give the eye time to follow the thumb.
      </p>
      <section className="mp-demo">
        <div className="mp-head">
          <Switch
            checked={on}
            onChange={(e) => set(e.target.checked)}
            style={{
              "--tzen-switch-duration": slow
                ? "calc(var(--tzen-duration-default) * 4)"
                : "var(--tzen-duration-default)",
            }}
          >
            Auto save
          </Switch>
          <Button
            variant="quiet"
            aria-pressed={slow}
            onClick={() => slowDown(!slow)}
          >
            {slow ? "0.25×" : "1×"} · {slow ? "Actual speed" : "Slow down"}
          </Button>
        </div>
        {guide.examples.slice(0, 2).map(({ part, duration, ease, why }) => (
          <div key={part} className="mp-lane">
            <div>
              <strong>{part}</strong>
              <small>
                {easings.find((e) => e.id === ease).name} ·{" "}
                {durations.find((d) => d.id === duration).value}
              </small>
            </div>
            <Track active={on} duration={duration} ease={ease} slow={slow} />
            <span>{why}</span>
          </div>
        ))}
      </section>
      <p>
        Toggle Auto save to compare the two dots. They show how far each change
        has progressed. {guide.guidance[1]}
      </p>
      <Scale duration />
      <p>{guide.guidance[0]}</p>
      <Scale />
      <h2>Choosing a pairing</h2>
      {guide.examples.slice(2).map(({ part, duration, ease, why }) => (
        <p key={part}>
          <strong>
            {part} · {durations.find((d) => d.id === duration).name} +{" "}
            {easings.find((e) => e.id === ease).name}
          </strong>
          <br />
          {why}
        </p>
      ))}
      <p>{guide.guidance[2]}</p>
      <JumpLink href="/motion.json">Motion guidance for agents (JSON)</JumpLink>
    </article>
  );
}
