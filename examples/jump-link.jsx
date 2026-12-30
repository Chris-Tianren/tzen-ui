import React, { useState } from "react";
import { JumpLink } from "../src/index.tsx";
import "../tzen.generated.css";
export default function Example() {
  return (
    <div className="hero">
      <div>
        Browse icons on{" "}
        <JumpLink external href="https://hugeicons.com/">
          Hugeicons
        </JumpLink>
      </div>
      <small>
        Hover to see the arrow move. Press Tab to see the focus ring.
      </small>
    </div>
  );
}
