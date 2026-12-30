import React, { useState } from "react";
import { Label, ToggleGroup } from "../src/index.tsx";
import "../tzen.generated.css";
const options = ["Left", "Center", "Right"].map((label) => ({
  value: label.toLowerCase(),
  label,
}));
export default function Example() {
  const [value, set] = useState(["left"]);
  const [variant, look] = useState("track");
  return (
    <div
      className="hero"
      style={{ position: "relative", paddingTop: 28, boxSizing: "border-box" }}
    >
      <ToggleGroup
        aria-label="Text alignment"
        options={options}
        value={value}
        onValueChange={set}
        variant={variant}
      />
      <div style={{ width: "min(260px,90%)", textAlign: value[0] }}>
        A quiet morning.
        <br />
        Light falls across the desk.
      </div>
      <Label requirement="none"
        style={{
          position: "absolute",
          top: 12,
          right: 14,
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 13,
        }}
      >
        Style
        <select value={variant} onChange={(e) => look(e.target.value)}>
          <option value="track">Track</option>
          <option value="pills">Pills</option>
          <option value="bare">Bare</option>
        </select>
      </Label>
    </div>
  );
}
