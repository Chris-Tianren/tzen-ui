import React, { useState } from "react";
import { CopyButton } from "../src/index.tsx";
import "../tzen.generated.css";
export default function Example() {
  const url = "https://example.com/invite";
  return (
    <div className="hero">
      <code>{url}</code>
      <CopyButton value={url} />
    </div>
  );
}
