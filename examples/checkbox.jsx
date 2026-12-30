import React, { useState } from "react";
import { Checkbox, CheckboxGroup } from "../src/index.tsx";
import "../tzen.generated.css";
const notices = ["Comments on my files", "Mentions", "Weekly summary"];
export default function Example() {
  const [selected, set] = useState(notices.slice(0, 2));
  const all = selected.length === notices.length;
  return (
    <section className="review form-grid">
      <CheckboxGroup aria-label="Preferences">
        <Checkbox>Remember me</Checkbox>
        <Checkbox disabled defaultChecked>
          Security alerts
        </Checkbox>
      </CheckboxGroup>
      <CheckboxGroup data-parent="" aria-label="Email notifications">
        <Checkbox
          checked={all}
          indeterminate={!all && selected.length > 0}
          onChange={(e) => set(e.target.checked ? notices : [])}
        >
          Email notifications
        </Checkbox>
        {notices.map((item) => (
          <Checkbox
            key={item}
            name="notifications"
            value={item}
            checked={selected.includes(item)}
            onChange={(e) =>
              set(
                e.target.checked
                  ? [...selected, item]
                  : selected.filter((v) => v !== item),
              )
            }
          >
            {item}
          </Checkbox>
        ))}
      </CheckboxGroup>
    </section>
  );
}
