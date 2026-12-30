import React, { useState } from "react";
import { Label, Input, JumpLink, Toggle, CopyButton } from "./src/index.tsx";
import pages from "./registry.js";
import base from "./foundations.json";
import inputs from "./forms.json";
import MotionPage from "./MotionPage";
import "./design-pages.css";

const input = pages.find((p) => p.id === "input");
const height = input.insights.find((i) => i.id === "height");
function Intro() {
  const [workspace, set] = useState(true);
  const [email, setEmail] = useState("alex@");
  const incomplete = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  return (
    <>
      <p>
        Tzen UI helps people and AI agents make better design decisions. Try a
        component, see how it behaves and learn when a different choice would
        better serve the person using it.
      </p>
      <div className="design-links">
        {[
          ["/design/insights", "Learn with Insights", "Explore a trade-off"],
          ["/", "Browse components", "Try the controls"],
          ["/design/agents", "Build with AI", "Give an agent context"],
        ].map(([href, title, text]) => (
          <JumpLink variant="plain" indicator="none" key={href} href={href}>
            <strong>{title} ↗</strong>
            <span>{text}</span>
          </JumpLink>
        ))}
      </div>
      <h2>Why Tzen exists</h2>
      <p>
        I started Tzen because every time I built something with AI, I found
        myself explaining the same little details all over again. I wanted to
        make those decisions once, try them in real projects and improve them as
        I learned.
      </p>
      <p>
        Watching others build their first products with AI, I recognized the
        same struggle. It’s easy to spot when something feels off and much
        harder to say why. That’s why Tzen pairs working components with the
        reasoning behind them. You can start with a default, see what it does
        and decide what fits your product.
      </p>
      <h2>What should happen when someone corrects an error?</h2>
      <p>
        The address below is incomplete. Focus the field and add the missing
        domain. Watch what changes as you type.
      </p>
      <div className="design-stage">
        <div className="intro-example">
          <Label htmlFor="intro-email" invalid={incomplete} requirement="none">
            Email address
          </Label>
          <Input
            id="intro-email"
            type="email"
            autoComplete="off"
            value={email}
            aria-invalid={incomplete}
            aria-describedby="intro-hint"
            onChange={(event) => setEmail(event.target.value)}
          />
          <div id="intro-hint" aria-live="polite">
            {incomplete
              ? email === "alex@"
                ? "Add a domain after @, such as example.com."
                : "Enter an address such as alex@example.com."
              : "The email address looks complete."}
          </div>
        </div>
      </div>
      <p>
        The border shows where you’re typing. The label and message still
        explain what needs attention. Giving each cue a job lets someone keep
        editing without having to leave the field to read the error again.
      </p>
      <JumpLink href="/input">Explore Input decisions</JumpLink>
      <h2>One request, two different dashboards</h2>
      <p>
        “Build me a dashboard.” An agent could start with a grid of charts. Who
        will use the dashboard, and what decision will they make? Switch roles
        to see what belongs at the top.
      </p>
      <div className="design-stage">
        <div className="design-row">
          {["Operations lead", "Executive"].map((s, i) => (
            <Toggle
              key={s}
              pressed={workspace === (i === 0)}
              onPressedChange={() => set(i === 0)}
            >
              {s}
            </Toggle>
          ))}
        </div>
        <div className="design-sample" aria-live="polite">
          <strong>
            {workspace
              ? "Which orders need attention now?"
              : "On-time delivery vs. last month"}
          </strong>
          {workspace ? (
            <>
              <div>
                Order 4821 <b>Delayed</b>
              </div>
              <div>
                Order 4819 <b>Address missing</b>
              </div>
            </>
          ) : (
            <>
              <div>
                On-time deliveries <b>96% ↑ 4 pts</b>
              </div>
              <div>
                Late deliveries <b>4% ↓ 4 pts</b>
              </div>
            </>
          )}
        </div>
        <p>
          {workspace
            ? "Prioritize exceptions and keep the next action nearby so a frequent task takes fewer steps."
            : "Lead with the trend and comparison period. Keep individual orders available for follow-up."}
        </p>
      </div>
    </>
  );
}
const prompt =
  "Build a sign-in page for a personal workspace using Tzen UI. Use email and password. Read components.json and apply the relevant insights. Ask only about missing details that would change the flow. Include keyboard access, loading, errors and recovery. Explain the key trade-off.";
function Agents() {
  return (
    <>
      <p>
        Describe who will use the product and what they need to accomplish. You
        can say “People need to see what went wrong while they fix their email
        address.” Tzen gives your agent a starting point for the details, from
        focus styles to accessible error messages.
      </p>
      <h2>1. Share the design knowledge</h2>
      <p>
        Give the agent access to these files by URL or attach downloaded copies.
        Include the component package and styles in the project.
      </p>
      {[
        ["components", "Component APIs, examples, choices and constraints"],
        ["tokens", "Primitive, semantic and component variables"],
        ["motion", "Timing, easing and reduced motion"],
      ].map(([file, desc]) => (
        <div className="design-file" key={file}>
          <JumpLink href={"/" + file + ".json"}>{file}.json</JumpLink>
          {desc}
        </div>
      ))}
      <h2>2. Try a brief</h2>
      <div className="design-stage">
        <p>{prompt}</p>
        <CopyButton value={prompt} label="Copy prompt" />
      </div>
      <h2>3. Ask only what changes the result</h2>
      <p>
        The brief already specifies who signs in and how. Start there. If the
        brief only said “Build a sign-in page,” ask whether people use a
        password, an email link or a company account. The answer changes the
        controls you need. Use the default input height unless the task calls
        for a change.
      </p>
      <h2>4. Check the result</h2>
      <p>
        Try signing in with an incomplete address. Can you find the problem, fix
        it with the keyboard and try again? Repeat on a narrow screen. If a
        detail feels wrong, describe where the task breaks down. Ask the agent
        to explain its choice and adjust that part of the flow.
      </p>
    </>
  );
}
function Insights() {
  const [choice, set] = useState(height.choices[0]);
  return (
    <>
      <p>
        Open Design Insights in the lower right of a component page to explore a
        design decision. Change the situation and compare what you gain and give
        up.
      </p>
      <h2>{height.question}</h2>
      <div className="design-stage">
        <div className="design-row">
          {height.choices.map((c) => (
            <Toggle
              key={c.id}
              pressed={c.id === choice.id}
              onPressedChange={() => set(c)}
            >
              {c.label}
            </Toggle>
          ))}
        </div>
        <Label requirement="none">
          Email
          <Input
            type="email"
            placeholder="you@example.com"
            style={{ "--tzen-input-height": choice.exampleHeight }}
          />
        </Label>
        <div aria-live="polite">
          <strong>{choice.recommendation}</strong>
          <p>{choice.reason}</p>
        </div>
      </div>
      <h2>What stays true?</h2>
      <p>{height.constraints.join(" ")}</p>
      <p>
        Agents read these same choices, including the conditions and reasons
        behind each recommendation.
      </p>
      <JumpLink href="/input">Explore Input</JumpLink>
    </>
  );
}
function Interaction() {
  const [on, set] = useState(false);
  return (
    <>
      <p>
        Give each signal one job. A press acknowledges an action, focus shows
        where the keyboard will act, and selection records a choice.
      </p>
      <h2>Focus without a layout shift</h2>
      <div className="design-stage">
        <Label requirement="none">
          Project name
          <Input placeholder="Try Tab or click here" />
        </Label>
        <Toggle pressed={on} onPressedChange={set}>
          Starred
        </Toggle>
      </div>
      <p>
        Focus the field. Its existing border changes color without changing
        width, adding a halo or moving nearby content. On a filled control, use
        a distinguishable border in the same color family.
      </p>
      <h2>Press, release, then tab away</h2>
      <p>
        Hold Starred, release it and move focus away. The selected fill stays
        until you toggle it again. The pointer press border uses 30% accent and
        clears on release. Keyboard focus remains visible while navigating.
      </p>
      <h2>Choose the right behavior</h2>
      <p>
        Use a <JumpLink href="/toggle">Toggle</JumpLink> for a persistent mode,
        a <JumpLink href="/switch">Switch</JumpLink> for an immediate setting
        and a <JumpLink href="/">Button</JumpLink> for a one-time action.
      </p>
      <p>
        When motion is reduced, keep the outcome clear without relying on
        movement.
      </p>
      <JumpLink href="/motion">Explore motion</JumpLink>
    </>
  );
}
function Tokens() {
  const [large, set] = useState(false);
  const key = "--tzen-input-height",
    role = inputs.input[key].slice(4, -1),
    raw = base.semantic[role.slice(7)];
  return (
    <>
      <p>
        Tokens give shared design values a name. Follow an input’s height from a
        raw measurement to the control that uses it.
      </p>
      {[
        ["Primitive", "--tzen-primitive-" + raw, base.primitive[raw]],
        ["Semantic", role, "Control height"],
        ["Component", key, "Input height"],
      ].map(([title, name, value]) => (
        <div key={title} className="design-file">
          <strong>{title}</strong>
          <code>{name}</code>
          {value}
        </div>
      ))}
      <h2>Change one field</h2>
      <p>
        Try a local override for a prominent search. The second field keeps the
        system default.
      </p>
      <div className="design-stage">
        <Toggle pressed={large} onPressedChange={set}>
          Roomier search
        </Toggle>
        <Label requirement="none">
          Search
          <Input
            style={{ [key]: large ? "44px" : undefined }}
            placeholder="Search projects"
          />
        </Label>
        <Label requirement="none">
          Filter
          <Input placeholder="Owner" />
        </Label>
        <code>
          {large ? ".search { --tzen-input-height: 44px; }" : inputs.input[key]}
        </code>
      </div>
      <p>
        Use a local override for a specific need. Change the shared role when
        the same decision should apply across controls. Check touch targets and
        wrapping before adopting a new size.
      </p>
      <JumpLink href="/tokens.json">View token definitions</JumpLink>
    </>
  );
}
export const designPages = [
  ["/design", "Introduction", "Getting Started", Intro],
  ["/design/agents", "For AI Agents", null, Agents],
  ["/design/insights", "Design Insights", "Design Principles", Insights],
  ["/motion", "Motion", "Foundations", MotionPage],
  ["/design/interaction", "Interaction", null, Interaction],
  ["/design/tokens", "Overview", "Design Tokens", Tokens],
];
export function DesignPage({ entry }) {
  const [url, title, , Content] = entry;
  if (Content === MotionPage) return <Content />;
  return (
    <article className="design-page">
      <h1>
        {url === "/design"
          ? "Learn why. Build better."
          : url === "/design/tokens"
            ? "Design Tokens"
            : title}
      </h1>
      <Content />
    </article>
  );
}
