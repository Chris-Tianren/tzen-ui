import React from "react";
import { Radio, RadioGroup } from "../src/index.tsx";
import "../tzen.generated.css";
const plans = [
  ["Standard", "Everyday chat", "Free", "Free"],
  ["Plus", "More messages and uploads", "$12/mo", "$120/yr"],
  ["Pro", "Highest usage limits", "$30/mo", "$300/yr"],
];
export default function Example() {
  const [yearly, setYearly] = React.useState(false);
  return (
    <section className="review form-grid">
      <RadioGroup aria-label="Billing cycle" name="billing">
        <Radio
          value="monthly"
          checked={!yearly}
          onChange={() => setYearly(false)}
        >
          Monthly
        </Radio>
        <Radio value="yearly" checked={yearly} onChange={() => setYearly(true)}>
          Yearly
        </Radio>
      </RadioGroup>
      <RadioGroup aria-label="Subscription plan" name="plan">
        {plans.map(([name, detail, month, year]) => (
          <Radio
            key={name}
            value={name.toLowerCase()}
            description={detail}
            trailing={yearly ? year : month}
            defaultChecked={name === "Plus"}
          >
            {name}
          </Radio>
        ))}
      </RadioGroup>
    </section>
  );
}
