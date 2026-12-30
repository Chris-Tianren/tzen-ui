import React, { useState } from "react";
import {
  Label, Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from "../src/index.tsx";
import "../tzen.generated.css";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
  UndoIcon,
  RedoIcon,
} from "@hugeicons/core-free-icons";
const tools = [
  ["Bold", TextBoldIcon],
  ["Italic", TextItalicIcon],
  ["Underline", TextUnderlineIcon],
  ["Undo", UndoIcon],
  ["Redo", RedoIcon],
];
export function Formatting({
  diagram = false,
  orientation = "horizontal",
  surface = "bare",
  size = "md",
}) {
  const [{ steps, index }, update] = useState({ steps: [[]], index: 0 });
  const active = steps[index];
  function apply(name) {
    if (name === "Undo" || name === "Redo") {
      update({ steps, index: index + (name === "Undo" ? -1 : 1) });
      return;
    }
    const next = active.includes(name)
      ? active.filter((item) => item !== name)
      : [...active, name];
    update({ steps: [...steps.slice(0, index + 1), next], index: index + 1 });
  }
  function tool([name, icon]) {
    const history = name === "Undo" || name === "Redo";
    return (
      <ToolbarButton
        key={name}
        size={size}
        aria-label={name}
        title={name}
        aria-pressed={history ? undefined : active.includes(name)}
        disabled={
          name === "Undo"
            ? index === 0
            : name === "Redo" && index === steps.length - 1
        }
        onClick={() => apply(name)}
      >
        <HugeiconsIcon
          icon={icon}
          size={{ sm: 14, md: 16, lg: 18 }[size]}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </ToolbarButton>
    );
  }
  return (
    <div className="formatting" data-direction={orientation}>
      <Toolbar
        orientation={orientation}
        surface={surface}
        aria-label="Text formatting"
      >
        <ToolbarGroup aria-label="Text style">
          {tools.slice(0, 3).map(tool)}
        </ToolbarGroup>
        <ToolbarSeparator
          orientation={orientation === "horizontal" ? "vertical" : "horizontal"}
        />
        <ToolbarGroup aria-label="History">
          {tools.slice(3).map(tool)}
        </ToolbarGroup>
      </Toolbar>
      {!diagram && (
        <output
          style={{
            fontWeight: active.includes("Bold") ? 700 : 400,
            fontStyle: active.includes("Italic") ? "italic" : "normal",
            textDecoration: active.includes("Underline") ? "underline" : "none",
          }}
        >
          A quiet morning.
        </output>
      )}
    </div>
  );
}
export default function ToolbarExamples() {
  const [surface, setSurface] = useState("bare");
  const [orientation, setOrientation] = useState("horizontal");
  const [size, setSize] = useState("md");
  return (
    <>
      <div className="hero formatting-stage">
        <Formatting {...{ surface, orientation, size }} />
      </div>
      <div className="example-options">
        <Label requirement="none">
          Surface{" "}
          <select value={surface} onChange={(e) => setSurface(e.target.value)}>
            {["bare", "soft", "floated"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Label>
        <Label requirement="none">
          Orientation{" "}
          <select
            value={orientation}
            onChange={(e) => setOrientation(e.target.value)}
          >
            <option>horizontal</option>
            <option>vertical</option>
          </select>
        </Label>
        <Label requirement="none">
          Size{" "}
          <select value={size} onChange={(e) => setSize(e.target.value)}>
            {["sm", "md", "lg"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Label>
      </div>
    </>
  );
}
