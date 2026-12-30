import React, { useState } from "react";
import { Button, Toggle } from "./src/index.tsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon, TextBoldIcon } from "@hugeicons/core-free-icons";
export function Starred({ choice }) {
  const [on, set] = useState(true);
  return (
    <div className="di-fields di-starred">
      <div className="di-line">
        <Toggle
          icon={<HugeiconsIcon icon={StarIcon} />}
          pressed={on}
          onPressedChange={set}
        >
          Starred
        </Toggle>
        {choice.id === "command" && (
          <Button variant="outline" disabled={!on} onClick={() => set(false)}>
            Reset
          </Button>
        )}
      </div>
      <div aria-live="polite">
        {["Design brief", "Release plan", "Meeting notes"].map((name, i) => (
          <div key={name} className="di-file" aria-hidden={i === 2 && on}>
            {name}
            {i !== 2 && <span aria-label="Starred">★</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
export function Naming({ choice }) {
  const [bold, set] = useState(false);
  return choice.id === "label" ? (
    <Starred choice={choice} />
  ) : (
    <div className="di-center">
      <Toggle
        aria-label="Bold"
        icon={<HugeiconsIcon icon={TextBoldIcon} />}
        pressed={bold}
        onPressedChange={set}
      />
      <span style={{ fontSize: 18, fontWeight: bold ? 700 : 400 }}>
        A quiet morning.
      </span>
    </div>
  );
}
