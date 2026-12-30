import {DesignPage, designPages} from "./DesignPages";
import { Toggle, ToggleGroup, Switch } from "./src/index.tsx";
import DesignInsights from "./DesignInsights.jsx";
import { Checkbox } from "./src/checkbox.tsx";
import { Radio, RadioGroup } from "./src/radio.tsx";
import DraftBadge from "./DraftBadge.jsx";
import pages from "./registry.js";
import { Field } from "./src/forms.tsx";
import Example from "./Example.jsx";
import { FormDiagram } from "./form-pages.jsx";
import { ActionsPage, Formatting } from "./action-examples.jsx";
import toolbarSpec from "./toolbar.json";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Moon02Icon,
  TextBoldIcon, StarIcon,
  Sun03Icon,
  Menu01Icon,
  Add01Icon,
  Remove01Icon,
  RefreshIcon,
  Copy01Icon,
} from "@hugeicons/core-free-icons";
import group from "./button-group.json";
const motion=pages.find(p=>p.id==="copy-button").tokens;
import copySpec from "./copy-button.json";
import jump from "./jump-link.json";
import {
  JumpLink,
  Button,
  Label, ButtonGroup,
  CopyButton,
  TzenChecked,
} from "./src/index.tsx";
import "./tzen.generated.css";
import "./gallery.css";
import spec from "./button.json";

function Icon({ icon = Add01Icon }) {
  return (
    <HugeiconsIcon icon={icon} size={16} strokeWidth={1.8} aria-hidden="true" />
  );
}
function Anatomy({ spec, children }) {
  return (
    <section className="anatomy">
      <h2>Anatomy</h2>
      {children && (
        <div className="diagram" aria-hidden="true" inert>
          {children}
        </div>
      )}
      <ol>
        {spec.anatomy.map(([title, body, part]) => (
          <li key={part} data-tzen-anatomy={part}>
            <strong>{title}</strong>
            <p>{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
function Usage({ spec }) {
  return (
    <div className="usage">
      {Object.entries(spec.usage).map(([title, lines]) => (
        <section key={title}>
          <h2>{title}</h2>
          <ul>
            {lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
function Range({ onChange }) {
  return (
    <ButtonGroup aria-label="Jump forward">
      {["Day", "Week", "Month"].map((name) => (
        <Button key={name} onClick={() => onChange?.(name)}>
          {name}
        </Button>
      ))}
    </ButtonGroup>
  );
}
function GroupPage() {
  const [zoom, setZoom] = useState(100);
  return (
    <>
      <div className="layout">
        <div>
          <h2>Interaction</h2>
          <p>
            Hover to darken the label. Hold down a button to see the raised surface and a 30% accent border. Both clear on release.
          </p>
          <p>
            Tab moves between actions. Enter or Space activates the focused
            button. Give every icon button an accessible name.
          </p>
          <h2>Vertical icon group</h2>
          <div className="row">
            <ButtonGroup orientation="vertical" aria-label="Zoom">
              <Button
                iconOnly
                aria-label="Zoom in"
                disabled={zoom >= 200}
                onClick={() => setZoom(zoom + 10)}
              >
                <Icon />
              </Button>
              <Button
                iconOnly
                aria-label="Reset zoom"
                onClick={() => setZoom(100)}
              >
                <Icon icon={RefreshIcon} />
              </Button>
              <Button
                iconOnly
                aria-label="Zoom out"
                disabled={zoom <= 50}
                onClick={() => setZoom(zoom - 10)}
              >
                <Icon icon={Remove01Icon} />
              </Button>
            </ButtonGroup>
            <output>{zoom}%</output>
          </div>
        </div>
        <aside>
          <h2>Group tokens</h2>
          {Object.entries(pages.find(p=>p.id==="button-group").tokens).map(([key, value]) => (
            <div className="token" key={key}>
              <span>{key}</span>
              <code>{value}</code>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
function CopyPage() {
  const url = "https://example.com/invite";
  return (
    <>
      <div className="layout">
        <div>
          <h2>Examples</h2>
          <div className="row">
            <CopyButton
              value={url}
              label="Copy invite link"
              variant="outline"
            />
            <CopyButton value={url} iconOnly label="Copy URL" />
            <CopyButton disabled value="" />
          </div>
          <h2>Interaction</h2>
          <p>
            Press Enter or Space to copy. If clipboard access fails, choose
            Retry or select the text manually. An empty value disables the
            button.
          </p>
          <h2>Confirmation timing</h2>
          <p>
            The outgoing label fades over {motion["--tzen-motion-soft-exit-duration"]}. After {motion["--tzen-motion-soft-enter-delay"]},
            the confirmation fades in over {motion["--tzen-motion-soft-enter-duration"]} while the check draws
            over {motion["--tzen-motion-soft-draw-duration"]}. The original label starts returning after{" "}
            {motion["--tzen-motion-soft-feedback-duration"]}.
          </p>
          <p>
            Reduced motion shows the result immediately. Screen readers receive
            a status update without moving focus.
          </p>
          <CopyButton
            value={JSON.stringify(motion, null, 2)}
            label="Copy motion tokens"
            variant="secondary"
          />
        </div>
        <aside>
          <h2>Motion tokens</h2>
          {Object.entries(motion).map(([key, value]) => (
            <div className="token" key={key}>
              {key}
              <code>{value}</code>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
function JumpPage() {
  const [focus, setFocus] = useState(() =>
    Object.fromEntries(
      ["width", "offset", "radius"].map((k) => [
        k,
        parseFloat(jump.tokens["--tzen-jump-link-focus-" + k]),
      ]),
    ),
  );
  const preview = Object.fromEntries(
    Object.entries(focus).map(([id, value]) => [
      "--tzen-jump-link-focus-" + id,
      value + "px",
    ]),
  );
  return (
    <>
      <h2>Keyboard focus</h2>
      <p>
        Width sets the thickness of the ring. Offset controls the gap between
        the link and the ring. Radius rounds the corners of the link box.
      </p>
      <div className="ring-lab">
        <div className="show-focus" style={preview}>
          <JumpLink href="/copy-button">Copy Button</JumpLink>
        </div>
        <div>
          {Object.entries(focus).map(([id, value]) => (
            <Label requirement="none" key={id}>
              Focus {id}
              <input
                type="range"
                min={id === "width" ? 1 : 0}
                max={id === "width" ? 6 : 12}
                value={value}
                onChange={(e) =>
                  setFocus({ ...focus, [id]: e.target.valueAsNumber })
                }
              />
              <output>{value}px</output>
            </Label>
          ))}
          <Button
            variant="secondary"
            onClick={() => setFocus({ width: 2, offset: 3, radius: 3 })}
          >
            Reset
          </Button>
        </div>
      </div>
      <div className="layout">
        <div>
          <h2>Examples</h2>
          <p>
            Read the <JumpLink href="/button-group">Button Group</JumpLink>{" "}
            guide.
          </p>
          <div className="row">
            <JumpLink href="/" variant="plain" tone="muted">
              Button
            </JumpLink>
            <JumpLink external indicator="square" href="https://hugeicons.com/">
              Icon library
            </JumpLink>
          </div>
          <h2>Interaction</h2>
          <p>
            Press Enter to follow a focused link. Internal links stay in this
            tab. External links open a new tab and announce that behavior to
            screen readers.
          </p>
        </div>
        <aside>
          <h2>Link tokens</h2>
          {Object.entries(pages.find(p=>p.id==="jump-link").tokens).map(([key, value]) => (
            <div className="token" key={key}>
              {key}
              <code>{value}</code>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
function ToolbarPage() {
  return (
    <>
      <div className="layout">
        <div>
          <h2>Keyboard interaction</h2>
          <p>
            Tab enters the toolbar. Use Left and Right to move across a row, or
            Up and Down in a column. Press Space or Enter to activate a tool.
            Disabled commands are skipped.
          </p>
          <h2>History</h2>
          <p>
            Undo restores the previous edit. Redo restores an undone edit.
            Making a new edit clears the redo history.
          </p>
        </div>
        <aside>
          <h2>Toolbar tokens</h2>
          {Object.entries(pages.find(p=>p.id==="toolbar").tokens).map(([key, value]) => (
            <div className="token" key={key}>
              {key}
              <code>{value}</code>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
function ButtonPage() {
  const [pressed, toggle] = useState(true);
  const [status, report] = useState("");
  return (
    <>
      {" "}
      <div className="layout">
        <div>
          <h2>Variants</h2>
          <div className="row">
            {Object.keys(spec.variants).map((name) => (
              <Button
                key={name}
                variant={name}
                onClick={() => report(spec.guidance[name])}
              >
                {name[0].toUpperCase() + name.slice(1)}
              </Button>
            ))}
          </div>
          <p className="feedback" role="status">
            {status || "Select a variant to see when to use it."}
          </p>
          <h2>Sizes and states</h2>
          <div className="row">
            {["sm", "md", "lg"].map((size, i) => (
              <Button
                key={size}
                size={size}
                variant="outline"
                onClick={() => report("Size · " + size)}
              >
                {["Small", "Medium", "Large"][i]}
              </Button>
            ))}
            <Button
              iconOnly
              aria-label="Add task"
              variant="outline"
              onClick={() => report("Add task")}
            >
              <Icon />
            </Button>
          </div>
          <div className="row">
            <Button
              variant="outline"
              aria-pressed={pressed}
              onClick={() => toggle(!pressed)}
            >
              Pin
            </Button>
            <Button loading variant="primary">
              Submitting
            </Button>
            <Button disabled variant="outline">
              Disabled
            </Button>
            <Button disabled variant="primary">
              Disabled
            </Button>
          </div>
          <h2>Combinations</h2>
          <div className="row">
            <Range
              onChange={(name) =>
                report("Jump forward by one " + name.toLowerCase())
              }
            />{" "}
            <CopyButton
              label="Copy tokens"
              value={JSON.stringify(spec.tokens, null, 2)}
            />
          </div>
        </div>
        <aside>
          <h2>Medium tokens</h2>
          {Object.entries(pages.find(p=>p.id==="button").tokens).map(([key, value]) => (
            <div className="token" key={key}>
              {key}
              <code>{value}</code>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
const diagrams = {
 switch:()=> <><Switch>Auto-save</Switch><Switch defaultChecked>File sizes</Switch><Switch disabled>Sync</Switch></>,
  "toggle-group": () => <ToggleGroup aria-label="Alignment" defaultValue={["Center"]} options={["Left","Center","Right"].map(label=>({label,value:label}))}/>,
  toggle: () => <><Toggle className="figure" icon={<Icon icon={TextBoldIcon} />} aria-label="Bold" /><Toggle className="figure" defaultPressed icon={<Icon icon={StarIcon} />}>Starred</Toggle></>,
  radio: () => (
    <RadioGroup aria-label="Subscription plan">
      <Radio defaultChecked value="plus" description="More messages and uploads">
        Plus
      </Radio>
      <Radio value="pro">Pro</Radio>
    </RadioGroup>
  ),
  checkbox: () => (
    <div>
      <Checkbox defaultChecked>Comments</Checkbox>
      <Checkbox indeterminate>Notifications</Checkbox>
    </div>
  ),
  form: FormDiagram,
  field: () => (
    <div className="guide-sample">
      <Field
        label="Work email"
        required
        description="We’ll send your invitation here."
      />
    </div>
  ),
  button: () => (
    <>
      <>
        <div className="figure">
          <Button>
            <Icon />
            New task
          </Button>
          <i className="surface">1</i>
          <i className="symbol">2</i>
          <i className="caption">3</i>
        </div>
        <div className="figure">
          <Button loading>New task</Button>
          <i className="progress">4</i>
        </div>
      </>
    </>
  ),
  "button-group": () => (
    <>
      <div className="figure group-figure">
        <Range />
        <i className="surface">1</i>
        <i className="symbol">2</i>
        <i className="divider">3</i>
      </div>
      <div className="figure group-figure held">
        <Range />
        <i className="progress">4</i>
      </div>
    </>
  ),
  "copy-button": () => (
    <>
      <div className="figure">
        <Button variant="secondary">
          <Icon icon={Copy01Icon} />
          Copy
        </Button>
        <i className="surface">1</i>
        <i className="symbol">2</i>
        <i className="caption">3</i>
      </div>
      <div className="figure">
        <Button variant="secondary">
          <span className="verified">
            <TzenChecked />
          </span>
          Copied
        </Button>
        <i className="symbol">4</i>
      </div>
    </>
  ),
  "jump-link": () => (
    <>
      <div className="figure jump-figure">
        <JumpLink external href="https://hugeicons.com/">
          Hugeicons
        </JumpLink>
        <i className="caption">1</i>
        <i className="symbol">2</i>
        <i className="arrow-pin">3</i>
      </div>
      <div className="figure show-focus">
        <JumpLink href="/button-group">Button Group</JumpLink>
        <i className="progress">4</i>
      </div>
    </>
  ),
  toolbar: () => (
    <>
      <div className="figure tool-figure">
        <Formatting diagram surface="soft" />
        <i className="surface">1</i>
        <i className="symbol">2</i>
        <i className="tool-divider">3</i>
        <i className="tool-history">4</i>
      </div>
    </>
  ),
};
const extensions = {
  button: ButtonPage,
  "button-group": GroupPage,
  "copy-button": CopyPage,
  "jump-link": JumpPage,
  toolbar: ToolbarPage,
};
const design = designPages.find(([url])=>url===location.pathname.replace(/\/$/, ""));
const isTheme = ["/theme", "/theme/actions", "/actions"].includes(
  location.pathname,
);
const current =
  pages.find(
    (p) => p.path === location.pathname || "/" + p.id === location.pathname,
  ) ?? pages[0];
const { path, title } = current;

function ThemePage({ theme }) {
  return (
    <>
      <h1>Theme</h1>
      <div
        role="tablist"
        aria-label="Component categories"
        className="theme-tabs"
      >
        <Button
          role="tab"
          id="actions-tab"
          variant="quiet"
          aria-selected="true"
          aria-controls="actions-panel"
          onClick={() =>
            document
              .getElementById("actions-panel")
              .focus({ preventScroll: true })
          }
        >
          Actions
        </Button>
      </div>
      <div
        role="tabpanel"
        id="actions-panel"
        aria-labelledby="actions-tab"
        tabIndex={0}
      >
        <ActionsPage theme={theme} />
      </div>
    </>
  );
}

function Gallery() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() =>
    (localStorage.getItem("tzen.theme")??localStorage.getItem("tian.theme")??localStorage.getItem("tr.theme")) === "Dark" ? "Dark" : "Light",
  );
  const next = theme === "Light" ? "Dark" : "Light";
  const menu = React.useRef(null);
  return (
    <div
      className="site"
      data-theme={theme}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <header className="global-header">
        {!isTheme && (
          <Button
            ref={menu}
            className="menu"
            variant="quiet"
            iconOnly
            aria-label={design?"Design menu":"Component menu"}
            aria-expanded={open}
            aria-controls="components"
            onClick={() => setOpen(!open)}
          >
            <Icon icon={Menu01Icon} />
          </Button>
        )}
        <JumpLink className="brand" href="/design" variant="plain" indicator="none">
          <strong>◒ <span>Tzen UI</span></strong>
        </JumpLink>
        <nav aria-label="Main">
          <JumpLink href="/design" variant="plain" indicator="none" aria-current={design?"page":undefined}>Design</JumpLink>
          <JumpLink
            href="/"
            variant="plain"
            indicator="none"
            aria-current={!isTheme && !design ? "page" : undefined}
          >
            Components
          </JumpLink>
          <JumpLink
            href="/theme/actions"
            variant="plain"
            indicator="none"
            aria-current={isTheme ? "page" : undefined}
          >
            Theme
          </JumpLink>
        </nav>
        <Button
          className="mode-switch"
          iconOnly
          variant="quiet"
          aria-label={"Switch to " + next.toLowerCase() + " mode"}
          title={next + " mode"}
          onClick={() => {
            setTheme(next);
            localStorage.setItem("tzen.theme", next);
          }}
        >
          <Icon icon={theme === "Light" ? Moon02Icon : Sun03Icon} />
        </Button>
      </header>
      <div className={isTheme ? "theme-view" : "shell"} data-open={open}>
        {!isTheme && (
          <aside className="rail" id="components">
            {design ? <nav aria-label="Design">{designPages.map(([url,label,group],i)=><React.Fragment key={url}>
              {group&&<small style={{marginTop:i?24:0}}>{group}</small>}
              <JumpLink href={url} variant="plain" indicator="none" aria-current={url===design[0]?"page":undefined}>{label}</JumpLink>
            </React.Fragment>)}</nav> : <nav aria-label="Components">
              {pages.map(({ path: url, title: label, category }, i) => (
                <React.Fragment key={url}>
                  {pages[i - 1]?.category !== category && (
                    <small style={{ marginTop: i ? 24 : 0 }}>{category}</small>
                  )}
                  <JumpLink
                    key={url}
                    variant="plain"
                    indicator="none"
                    href={url}
                    aria-current={path === url ? "page" : undefined}
                  >
                    {label}
                    <DraftBadge spec={pages[i]} />
                  </JumpLink>
                </React.Fragment>
              ))}
            </nav>}
          </aside>
        )}
        <main>{isTheme ? <ThemePage theme={theme} /> : design ? <DesignPage entry={design} /> : <Page />}
          <footer className="site-license">
            © 2026 Chris Zhang (Tzen UI)
            <JumpLink href="./LICENSE.txt">MIT License</JumpLink>
            <JumpLink href="./THIRD_PARTY_NOTICES.txt">Third-party notices</JumpLink>
          </footer>
        </main>
        {!isTheme && !design && current.insights?.length > 0 && !open && <DesignInsights spec={current} />}
      </div>
    </div>
  );
}
document.title = "Tzen UI · " + (isTheme ? "Theme · Actions" : design ? design[1] : title);
createRoot(document.getElementById("root")).render(<Gallery />);

function Page() {
  const {
    id,
    title,
    overview,
    api,
    accessibility,
    interaction,
    related,
    tokens,
    states,
    sizes,
    variants,
  } = current;
  const Diagram = diagrams[current.diagram ?? id];
  const Extra = extensions[id];
  return (
    <>
      <h1>
        {title}
        <DraftBadge spec={current} />
      </h1>
      <p>{overview}</p>
      <Example name={id} />
      {current.anatomy?.length > 0 && (
        <Anatomy spec={current}>{Diagram && <Diagram id={id} />}</Anatomy>
      )}
      {current.usage && <Usage spec={current} />}
      {id==="switch" && <><h2>Motion</h2><p>Hold the switch to stretch the thumb by {tokens["--tzen-switch-stretch"]}. Release to slide it across in {tokens["--tzen-switch-duration"]}. The thumb uses Ease Out while the track uses Ease In Out. <JumpLink href="/motion">Compare both curves</JumpLink>. With reduced motion, the same state change is immediate.</p></>}
      {Extra && <Extra />}
      <section className="reference">
        <Properties
          title="Options"
          values={Object.fromEntries(
            Object.entries({
              Variants: Array.isArray(variants)
                ? variants
                : Object.keys(variants ?? {}),
              Sizes: sizes,
              States: states,
            })
              .filter(([, items]) => items?.length)
              .map(([name, items]) => [name, items.join(" · ")]),
          )}
        />
        {interaction && (
          <>
            <h2>Interaction check</h2>
            <p>{interaction}</p>
          </>
        )}
        {accessibility && (
          <>
            <h2>Accessibility</h2>
            <p>{accessibility}</p>
          </>
        )}
        <Properties title="API reference" values={api} />
        {!Extra && <Properties title="Design tokens" values={tokens} />}
        {related?.length > 0 && (
          <>
            <h2>Related components</h2>
            {related.map((key) => {
              const item = pages.find((p) => p.id === key);
              return (
                <JumpLink key={key} href={item.path}>
                  {item.title}
                </JumpLink>
              );
            })}
          </>
        )}
      </section>
    </>
  );
}
function Properties({ title, values }) {
  if (!values || !Object.keys(values).length) return null;
  return (
    <>
      <h2>{title}</h2>
      <dl>
        {Object.entries(values).map(([k, v]) => (
          <div key={k}>
            <dt>
              <code>{k}</code>
            </dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
