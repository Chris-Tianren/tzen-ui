import React, { useState } from "react";
import { CopyButton, Input, Button } from "./src/index.tsx";

const guides = import.meta.glob("./prompts/*.json", {
  eager: true,
  import: "default",
});

export default function Prompt({ name, visible }) {
  const {
    description: intro,
    prompt: template,
    fields: params,
  } = guides[`./prompts/${name}.json`];
  const [edits, set] = useState({});
  const value = (k) =>
    edits[k] ?? (Array.isArray(params[k]) ? params[k][0] : params[k]);
  const parts = template.split(/\{([^}]+)\}/);
  const text = parts.map((s, i) => (i % 2 ? value(s) : s)).join("");
  const error = Object.keys(params).some((k) =>
    typeof params[k] === "number"
      ? !/^[1-9]\d*$/.test(String(value(k)))
      : !value(k).trim(),
  )
    ? "Fill in every field. Use positive whole numbers for numeric values."
    : Number(value("Minimum height")) > Number(value("Maximum height"))
      ? "Maximum height must be at least the minimum height."
      : "";
  return (
    <div hidden={!visible}>
      <div className="prompt-sheet" lang="en">
        <div className="prompt-head">
          <strong>Overview</strong>
          <CopyButton
            size="sm"
            label="Copy overview"
            copiedLabel="Copied"
            value={intro}
          />
        </div>
        <p>{intro}</p>
        <div className="prompt-head">
          <strong>AI Prompt</strong>
          <Button size="sm" variant="quiet"
            className="prompt-reset"
            type="button"
            onClick={() => set({})}
          >
            Reset values
          </Button>
        </div>
        <div className="prompt-hint">
          Edit the <span>blue fields</span> to customize the prompt. Your edits
          are included when you copy.
        </div>
        <div className="prompt-text">
          {parts.map((s, i) => {
            if (i % 2 === 0) return s;
            const v = value(s);
            const props = {
              "aria-label": s,
              title: s,
              value: v,
              onChange: (e) => set({ ...edits, [s]: e.target.value }),
            };
            return Array.isArray(params[s]) ? (
              <select key={i} {...props}>
                {params[s].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <Input
                key={i}
                {...props}
                inputMode={typeof params[s] === "number" ? "numeric" : "text"}
                style={{
                  width:
                    Math.max(
                      3,
                      [...String(v)].reduce(
                        (n, c) => n + (c.charCodeAt(0) > 255 ? 1 : 0.59),
                        1.5,
                      ),
                    ) + "em",
                }}
              />
            );
          })}
        </div>
        <div className="prompt-foot">
          <span role="alert">{error}</span>
          <CopyButton
            label="Copy prompt"
            copiedLabel="Copied"
            variant="primary"
            value={text}
            disabled={!!error}
          />
        </div>
      </div>
    </div>
  );
}
