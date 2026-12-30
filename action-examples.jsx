import React, { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
} from "@hugeicons/core-free-icons";
import {
  Button,
  ButtonGroup,
  CopyButton,
  JumpLink,

} from "./src/index.tsx";

import { Formatting } from "./examples/toolbar.jsx";
export { Formatting };
export function ActionsPage({ theme }) {
  const [pressed, toggle] = useState(true);
  const [message, report] = useState("");
  const [count, setCount] = useState(0);
  return (
    <>
      <div className="review">
        <strong>Tzen UI · {theme}</strong>
        <h2>Button</h2>
        {[
          "primary default link",
          "secondary outline quiet",
          "floated danger",
        ].map((row) => (
          <div key={row} className="row">
            {row.split(" ").map((variant) => (
              <Button
                key={variant}
                variant={variant}
                onClick={() => report(variant + " selected")}
              >
                {variant[0].toUpperCase() + variant.slice(1)}
              </Button>
            ))}
          </div>
        ))}
        <h2>Button sizes and states</h2>
        <div className="row">
          <Button
            variant="outline"
            size="sm"
            onClick={() => report("Small selected")}
          >
            Small
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => report("Large selected")}
          >
            Large
          </Button>
          <Button
            iconOnly
            aria-label="Add item"
            variant="outline"
            onClick={() => setCount(count + 1)}
          >
            <HugeiconsIcon icon={Add01Icon} size={16} />
          </Button>
          {count > 0 && <output>{count}</output>}
        </div>
        <div className="row">
          <Button
            variant="outline"
            aria-pressed={pressed}
            onClick={() => toggle(!pressed)}
          >
            {pressed ? "Pressed" : "Press"}
          </Button>
          <Button variant="primary" loading>
            Saving
          </Button>
        </div>
        <div className="row">
          <Button disabled variant="outline">
            Disabled
          </Button>
          <Button disabled variant="primary">
            Disabled
          </Button>
        </div>
        <small role="status">{message}</small>
        <h2>Button Group</h2>
        <ButtonGroup aria-label="Move forward">
          {["Day", "Week", "Month"].map((unit) => (
            <Button
              key={unit}
              onClick={() => report("Forward one " + unit.toLowerCase())}
            >
              {unit}
            </Button>
          ))}
        </ButtonGroup>
        <h2>Toolbar</h2>
        <Formatting />
        <h2>Copy Button</h2>
        <div className="row">
          <CopyButton value="Tzen UI" />
          <CopyButton label="Copy name" value="Tzen UI" variant="outline" />
          <CopyButton value="Tzen UI" label="Copy Tzen UI" iconOnly />
        </div>
        <h2>Jump Link</h2>
        <div className="row">
          <JumpLink href="/toolbar">Toolbar</JumpLink>
          <JumpLink external href="https://hugeicons.com/">
            Hugeicons
          </JumpLink>
        </div>
      </div>
    </>
  );
}
