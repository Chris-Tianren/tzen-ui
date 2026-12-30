import { HugeiconsIcon } from "@hugeicons/react";
import {
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@hugeicons/core-free-icons";
import { Starred, Naming } from "./ToggleInsights.jsx";
import React, { useState, useEffect, useRef } from "react";
import {
  Button,
  ButtonGroup,
  ToggleGroup,
  Switch,
  CopyButton,
  JumpLink,
  Label,
  Input,
  Textarea,
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioGroup,
} from "./src/index.tsx";
import { Formatting } from "./examples/toolbar.jsx";

function Emphasis({ choice }) {
  const primary = choice.id === "single";
  const [result, set] = useState("");
  return (
    <div className="di-center">
      <strong>{primary ? "Ready to publish?" : "Choose a file format"}</strong>
      <div className="di-line">
        {(primary
          ? ["Save draft", "Publish"]
          : ["Export CSV", "Export PDF"]
        ).map((name, i) => (
          <Button
            key={name}
            variant={primary && i === 1 ? "primary" : "outline"}
            onClick={() => set(name)}
          >
            {name}
          </Button>
        ))}
      </div>
      <output>{result ? "Selected · " + result : "Try either action"}</output>
    </div>
  );
}
function Progress() {
  const [state, set] = useState("Ready");
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  function save() {
    set("Saving…");
    timer.current = setTimeout(() => set("Draft saved"), 1500);
  }
  return (
    <div className="di-center">
      <div className="di-line">
        <Button variant="primary" loading={state === "Saving…"} onClick={save}>
          Save changes
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            clearTimeout(timer.current);
            set("Cancelled");
          }}
        >
          Cancel
        </Button>
      </div>
      <output>{state}</output>
    </div>
  );
}
function Zoom() {
  const [zoom, set] = useState(125);
  return (
    <div className="di-center">
      <output style={{ fontSize: zoom * 0.2 }}>{zoom}%</output>
      <ButtonGroup aria-label="Zoom">
        <Button
          aria-label="Zoom out"
          disabled={zoom <= 75}
          onClick={() => set(zoom - 25)}
        >
          −
        </Button>
        <Button onClick={() => set(100)}>Reset</Button>
        <Button
          aria-label="Zoom in"
          disabled={zoom >= 200}
          onClick={() => set(zoom + 25)}
        >
          +
        </Button>
      </ButtonGroup>
    </div>
  );
}
function Confirm() {
  return (
    <div className="di-fields">
      {["TK-204", "TK-205"].map((value) => (
        <div key={value} className="di-line">
          <code>{value}</code>
          <CopyButton
            label={"Copy " + value}
            copiedLabel="Copied"
            value={value}
          />
        </div>
      ))}
    </div>
  );
}
function Links({ choice }) {
  return choice.id === "inline" ? (
    <div>
      Pair an <JumpLink href="/input">Input</JumpLink> with a visible{" "}
      <JumpLink href="/label">Label</JumpLink>.
    </div>
  ) : (
    <div className="di-fields">
      <JumpLink variant="plain" href="/input">
        Input
      </JumpLink>
      <JumpLink variant="plain" href="/label">
        Label
      </JumpLink>
    </div>
  );
}
function History({ choice }) {
  return (
    <div className="di-center">
      <Formatting surface="soft" size="sm" />
      <span>
        {choice.id === "toggle"
          ? "Try Bold and Italic together."
          : "Apply Bold, then Undo and Redo."}
      </span>
    </div>
  );
}
function Markers({ choice }) {
  const few = choice.id === "few";
  return (
    <div className="di-fields">
      <span>
        {few ? "* Required" : "All fields required unless marked optional"}
      </span>
      {["Name", "Email", "Company"].map((name, i) => {
        const required = i === 1 || (!few && i === 0);
        return (
          <div key={name}>
            <Label
              htmlFor={"di-" + name}
              requirement={
                few
                  ? required
                    ? "required"
                    : "none"
                  : required
                    ? "none"
                    : "optional"
              }
            >
              {name}
            </Label>
            <Input required={required} id={"di-" + name} />
          </div>
        );
      })}
    </div>
  );
}
function Space({ choice }) {
  return (
    <div className="di-fields">
      <div>
        <Label htmlFor="di-draft" requirement="none">
          Project notes
        </Label>
        <Textarea
          id="di-draft"
          style={{ height: choice.id === "note" ? 76 : 158 }}
          defaultValue={
            "Create a quiet place to write.\n\nKeep drafts easy to find. Let writers pick up where they left off, even on a smaller screen."
          }
        />
      </div>
    </div>
  );
}
function Partial() {
  const items = ["Comments", "Mentions", "Weekly digest"];
  const [selected, set] = useState(items.slice(0, 2));
  return (
    <div className="di-fields">
      <CheckboxGroup data-parent="" aria-label="Updates">
        <Checkbox
          checked={selected.length === items.length}
          indeterminate={selected.length > 0 && selected.length < items.length}
          onChange={(e) => set(e.target.checked ? items : [])}
        >
          All updates
        </Checkbox>
        {items.map((item) => (
          <Checkbox
            key={item}
            checked={selected.includes(item)}
            onChange={(e) =>
              set(
                e.target.checked
                  ? [...selected, item]
                  : selected.filter((x) => x !== item),
              )
            }
          >
            {item}
          </Checkbox>
        ))}
      </CheckboxGroup>
      <output>
        {selected.length} of {items.length} selected
      </output>
    </div>
  );
}
function Focus() {
  return (
    <CheckboxGroup aria-label="Channels">
      <Checkbox defaultChecked>Email</Checkbox>
      <Checkbox>Push notifications</Checkbox>
      <Checkbox defaultChecked>Text messages</Checkbox>
    </CheckboxGroup>
  );
}
function Compare({ choice }) {
  const simple = choice.id === "simple";
  return (
    <div className="di-fields">
      <strong>{simple ? "Billing cycle" : "Choose your plan"}</strong>
      <RadioGroup
        name={"di-" + choice.id}
        aria-label={simple ? "Billing cycle" : "Plan"}
      >
        {(simple
          ? [["Monthly"], ["Yearly"]]
          : [
              ["Basic", "One workspace", "$0"],
              ["Plus", "Five workspaces", "$12"],
              ["Pro", "Unlimited workspaces", "$30"],
            ]
        ).map(([name, detail, price], i) => (
          <Radio
            key={name}
            value={name}
            defaultChecked={!i}
            description={detail}
            trailing={price}
          >
            {name}
          </Radio>
        ))}
      </RadioGroup>
    </div>
  );
}
const formatIcons = {
  Bold: TextBoldIcon,
  Italic: TextItalicIcon,
  Underline: TextUnderlineIcon,
};
function Combination({ choice }) {
  const multiple = choice.id === "multiple";
  const [align, position] = useState(["Left"]);
  const [styles, apply] = useState(["Bold"]);
  return (
    <div className="di-fields">
      <div className="di-line">
        <ToggleGroup
          aria-label={choice.label}
          multiple={multiple}
          options={(multiple
            ? ["Bold", "Italic", "Underline"]
            : ["Left", "Center", "Right"]
          ).map((label) => ({
            value: label,
            label,
            iconOnly: multiple,
            icon: multiple ? (
              <HugeiconsIcon icon={formatIcons[label]} strokeWidth={1.8} />
            ) : undefined,
          }))}
          value={multiple ? styles : align}
          onValueChange={multiple ? apply : position}
        />
      </div>
      <div
        style={
          multiple
            ? {
                fontWeight: styles.includes("Bold") ? 700 : 400,
                fontStyle: styles.includes("Italic") ? "italic" : "normal",
                textDecoration: styles.includes("Underline")
                  ? "underline"
                  : "none",
              }
            : { textAlign: align[0].toLowerCase() }
        }
      >
        A quiet morning.
      </div>
    </div>
  );
}
function CommitExample({ immediate }) {
  const [saved, save] = useState(false);
  const [pending, edit] = useState(false);
  return (
    <div className="di-fields">
      {immediate ? (
        <Switch checked={saved} onChange={(e) => save(e.target.checked)}>
          File extensions
        </Switch>
      ) : (
        <Checkbox checked={pending} onChange={(e) => edit(e.target.checked)}>
          File extensions
        </Checkbox>
      )}
      <div
        role="status"
        style={{ paddingBlock: 12, borderBlock: "1px solid var(--line)" }}
      >
        Design brief{saved ? ".pdf" : ""}
      </div>
      <div style={{ height: 32 }}>
        {immediate ? (
          <small>Changes apply immediately</small>
        ) : (
          <Button disabled={pending === saved} onClick={() => save(pending)}>
            Save
          </Button>
        )}
      </div>
    </div>
  );
}
export const demosByComponent = {
  switch: {
    commit: ({ choice }) => (
      <CommitExample key={choice.id} immediate={choice.id === "immediate"} />
    ),
  },
  "toggle-group": { combine: Combination },
  toggle: { persistence: Starred, naming: Naming },
  button: { emphasis: Emphasis, progress: Progress },
  "button-group": { seams: Zoom },
  "copy-button": { confirmation: Confirm },
  "jump-link": { underline: Links },
  toolbar: { history: History },
  label: { requirement: Markers },
  textarea: { space: Space },
  checkbox: { partial: Partial, focus: Focus },
  radio: { comparison: Compare },
};
