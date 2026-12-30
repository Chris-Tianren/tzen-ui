import React, { useState } from "react";
import { Button, ButtonGroup } from "../src/index.tsx";
import "../tzen.generated.css";
function Range({ onChange }) {
  return (
    <ButtonGroup aria-label="Jump forward">
      {["Day", "Week", "Month"].map((name) => (
        <Button key={name} onClick={() => onChange(name)}>
          {name}
        </Button>
      ))}
    </ButtonGroup>
  );
}
export default function Example() {
  const [date, setDate] = useState(() => new Date());
  function advance(unit) {
    const next = new Date(date);
    if (unit === "Month") {
      const day = next.getDate();
      next.setMonth(next.getMonth() + 2, 0);
      next.setDate(Math.min(day, next.getDate()));
    } else next.setDate(next.getDate() + (unit === "Week" ? 7 : 1));
    setDate(next);
  }
  return (
    <div className="hero">
      <small>Jump forward by one day, week or month</small>
      <Range onChange={advance} />
      <output>{date.toLocaleDateString("en-US", { dateStyle: "long" })}</output>
    </div>
  );
}
