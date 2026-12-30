import React, { useState } from "react";
import { Toggle } from "../src/index.tsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { TextBoldIcon, StarIcon } from "@hugeicons/core-free-icons";
import "../tzen.generated.css";
export default function Example() {
  const [bold, format] = useState(false);
  const [starred, filter] = useState(true);
  return (
    <div className="hero">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "22px 20px",
          alignItems: "center",
          justifyItems: "start",
        }}
      >
        <Toggle
          aria-label="Bold"
          icon={<HugeiconsIcon icon={TextBoldIcon} strokeWidth={1.8} />}
          pressed={bold}
          onPressedChange={format}
        />
        <span style={{ fontWeight: bold ? 700 : 400 }}>A quiet morning.</span>
        <Toggle
          icon={<HugeiconsIcon icon={StarIcon} strokeWidth={1.8} />}
          pressed={starred}
          onPressedChange={filter}
        >
          Starred
        </Toggle>
        <span role="status">{starred ? "2 starred files" : "All 3 files"}</span>
      </div>
    </div>
  );
}
