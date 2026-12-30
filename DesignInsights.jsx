import {Button} from "./src/index.tsx";
import { demosByComponent } from "./InsightDemos.jsx";
import React, { useState, useRef, useEffect } from "react";
import { Input, Label } from "./src/forms.tsx";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BulbIcon,
  Cancel01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import "./insights.css";

function Field({ name, id, ...props }) {
  return (
    <div>
      <Label requirement="none" htmlFor={id}>
        {name}
      </Label>
      <Input id={id} autoComplete="off" {...props} />
    </div>
  );
}
function Height({ choice, defaultHeight }) {
  return (
    <div
      className="di-fields"
      style={{ "--tzen-input-height": choice.exampleHeight ?? defaultHeight }}
    >
      <Field name="Work email" id="di-work" placeholder="alex@example.com" />
      {choice.id === "dense" && (
        <>
          <Field name="Company" id="di-company" placeholder="Studio" />
          <Field name="Role" id="di-role" placeholder="Designer" />
        </>
      )}
    </div>
  );
}
function Layout({ choice }) {
  const alternate = choice.id === "left";
  return (
    <div className={"di-fields di-layout " + (alternate ? "di-left" : "")}>
      <Field name="Name" id="di-name" defaultValue="Alex Chen" />
      <Field name="City" id="di-city" defaultValue="Seattle" />
    </div>
  );
}
function Placeholder() {
  const [value, set] = useState("");
  const props = {
    value,
    onChange: (e) => set(e.target.value),
    autoComplete: "off",
  };
  return (
    <div className="di-fields">
      <Input
        aria-label="Work email without visible label"
        placeholder="Work email"
        {...props}
      />
      <Field
        name="Work email"
        id="di-email"
        placeholder="alex@example.com"
        {...props}
      />
      <Button size="sm" variant="quiet"
        className="di-action"
        onClick={() => set(value ? "" : "alex@example.com")}
      >
        {value ? "Reset" : "Fill fields"}
      </Button>
    </div>
  );
}
function Validation({ choice }) {
  const alternate = choice.id === "blur";
  const [value, set] = useState("");
  const [blurred, blur] = useState(false);
  const timer = useRef(),
    field = useRef();
  function stop() {
    clearInterval(timer.current);
  }
  useEffect(() => () => clearInterval(timer.current), []);
  function replay() {
    stop();
    set("");
    blur(false);
    field.current.focus();
    const sample = "alex@";
    let step = 0;
    timer.current = setInterval(() => {
      if (++step <= sample.length) set(sample.slice(0, step));
      else if (step === sample.length + 4) {
        stop();
        field.current.blur();
      }
    }, 240);
  }
  const invalid =
    !!value && (!alternate || blurred) && !/^[^@\s]+@[^@\s]+$/.test(value);
  return (
    <div className="di-fields">
      <div>
        <Label htmlFor="di-check" requirement="none" invalid={invalid}>
          Work email
        </Label>
        <Input
          ref={field}
          type="email"
          autoComplete="off"
          id="di-check"
          value={value}
          placeholder="alex@example.com"
          aria-invalid={!!invalid}
          aria-describedby="di-help"
          onChange={(e) => {
            stop();
            set(e.target.value);
          }}
          onBlur={() => {
            stop();
            blur(true);
          }}
        />
        <div id="di-help" aria-live="polite" data-error={!!invalid}>
          {invalid
            ? "Enter a complete email address."
            : "Try typing alex@ and leaving the field."}
        </div>
      </div>
      <Button size="sm" variant="quiet" className="di-action" onClick={replay}>
        Replay typing
      </Button>
    </div>
  );
}
const demos = {
  height: Height,
  placement: Layout,
  placeholder: Placeholder,
  validation: Validation,
};
function Icon({ icon }) {
  return (
    <HugeiconsIcon icon={icon} size={18} strokeWidth={1.7} aria-hidden="true" />
  );
}
export default function DesignInsights({ spec }) {
  const { insights, tokens, title } = spec;
  const [index, go] = useState(0),
    [mode, choose] = useState(0);
  const [visible, show] = useState(false);
  const { id, question, choices } = insights[index];
  const Demo = (spec.id === "input" ? demos : demosByComponent[spec.id])[id],
    choice = choices[mode];
  function move(delta) {
    choose(0);
    go((index + delta + insights.length) % insights.length);
  }
  return (
    <>
      <Button size="sm" variant="quiet" className="di-launch" popoverTarget="di-panel">
        <Icon icon={BulbIcon} />
        Insights
      </Button>
      <div
        id="di-panel"
        role="dialog"
        aria-label={title + " design insights"}
        popover="auto"
        onBeforeToggle={(event) => show(event.nativeEvent.newState === "open")}
      >
        <div className="di-row">
          <Icon icon={BulbIcon} />
          Design insights<span>{title}</span>
          <Button size="sm" variant="quiet"
            aria-label="Close insights"
            popoverTarget="di-panel"
            popoverTargetAction="hide"
          >
            <Icon icon={Cancel01Icon} />
          </Button>
        </div>
        <div className="di-title" aria-live="polite">
          {question}
        </div>
        <div className="di-stage">
          {visible && (
            <Demo
              key={
                ["validation", "emphasis", "comparison"].includes(id)
                  ? choice.id
                  : id
              }
              choice={choice}
              defaultHeight={tokens["--tzen-input-height"]}
            />
          )}
        </div>
        {choices.length > 1 && (
          <div className="di-options">
            {choices.map((opt, i) => (
              <Button size="sm" variant="quiet"
                key={opt.id}
                aria-pressed={mode === i}
                onClick={() => choose(i)}
              >
                {opt.label}
              </Button>
            ))}
          </div>
        )}
        <div className="di-copy" aria-live="polite">
          {choice.recommendation} {choice.reason}
        </div>
        {insights.length > 1 && (
          <div className="di-row di-bottom">
            <span>
              0{index + 1} / 0{insights.length}
            </span>
            {insights.map(({ question: q, id }, i) => (
              <Button size="sm" variant="quiet"
                key={id}
                aria-label={q}
                aria-current={i === index ? "step" : undefined}
                onClick={() => move(i - index)}
              />
            ))}
            <Button size="sm" variant="quiet" aria-label="Previous insight" onClick={() => move(-1)}>
              <Icon icon={ArrowLeft01Icon} />
            </Button>
            <Button size="sm" variant="quiet" aria-label="Next insight" onClick={() => move(1)}>
              <Icon icon={ArrowRight01Icon} />
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
