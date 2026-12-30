import React, { useState } from "react";
import { Button } from "../src/index.tsx";
import "../tzen.generated.css";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon } from "@hugeicons/core-free-icons";
function Icon({ icon = Add01Icon }) {
  return (
    <HugeiconsIcon icon={icon} size={16} strokeWidth={1.8} aria-hidden="true" />
  );
}
export default function Example() {
  const [busy, load] = useState(false);
  return (
    <div className="hero">
      <Button
        loading={busy}
        onClick={() => {
          load(true);
          setTimeout(() => load(false), 1100);
        }}
      >
        <Icon />
        New task
      </Button>
      <small>Press to preview the loading state</small>
    </div>
  );
}
