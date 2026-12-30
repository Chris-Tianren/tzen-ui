import React, { useState } from "react";
import { Switch } from "../src/index.tsx";
import "../tzen.generated.css";
export default function Example() {
  const [extensions, show] = useState(true);
  const [sizes, measure] = useState(false);
  return (
    <div className="hero">
      <div
        style={{
          display: "grid",
          width: "min(280px, 88%)",
          gap: "var(--tzen-switch-row-gap)",
        }}
      >
        <Switch
          labelPosition="start"
          checked={extensions}
          onChange={(e) => show(e.target.checked)}
        >
          File extensions
        </Switch>
        <Switch
          labelPosition="start"
          checked={sizes}
          onChange={(e) => measure(e.target.checked)}
        >
          File sizes
        </Switch>
        <div
          role="status"
          style={{
            borderTop: "1px solid #8884",
            paddingTop: 12,
            display: "grid",
            gap: 6,
            fontSize: 14,
          }}
        >
          {[
            ["Design brief", ".pdf", "2.4 MB"],
            ["Cover", ".png", "860 KB"],
          ].map(([name, ext, size]) => (
            <div
              key={name}
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              <span>
                {name}
                {extensions && ext}
              </span>
              <span>{sizes && size}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
