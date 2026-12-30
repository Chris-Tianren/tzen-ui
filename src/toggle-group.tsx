import { useState, type ReactNode, type CSSProperties } from "react";
import { Toggle } from "./toggle.js";
export type ToggleGroupProps = {
  "aria-label": string;
  options: readonly {
    value: string;
    label: string;
    icon?: ReactNode;
    iconOnly?: boolean;
  }[];
  variant?: "track" | "pills" | "bare";
  multiple?: boolean;
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (next: string[]) => void;
  disabled?: boolean;
  style?: CSSProperties;
};
export function ToggleGroup({
  options,
  variant = "track",
  multiple = false,
  value,
  defaultValue = [],
  onValueChange,
  disabled,
  style,
  "aria-label": name,
}: ToggleGroupProps) {
  const [local, set] = useState(defaultValue);
  const selected = multiple ? (value ?? local) : (value ?? local).slice(0, 1);
  const [stop, tab] = useState<string>();
  const entry =
    options.find((o) => o.value === stop) ??
    options.find((o) => selected.includes(o.value)) ??
    options[0];
  return (
    <div
      role="group"
      aria-label={name}
      className="tzen-toggle-group"
      data-tzen-component="toggle-group"
      data-tzen-part="root"
      data-variant={variant}
      style={style}
      onKeyDown={(e) => {
        const buttons = Array.from(e.currentTarget.querySelectorAll("button"));
        const i = buttons.indexOf(e.target as HTMLButtonElement);
        const delta =
          getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1;
        const target: Record<string, number> = {
          ArrowRight: (i + delta + buttons.length) % buttons.length,
          ArrowLeft: (i - delta + buttons.length) % buttons.length,
          Home: 0,
          End: buttons.length - 1,
        };
        if (Object.hasOwn(target, e.key)) {
          e.preventDefault();
          buttons[target[e.key]]?.focus();
        }
      }}
    >
      {options.map(({ value: key, label, icon, iconOnly }) => (
        <Toggle
          key={key}
          disabled={disabled}
          tabIndex={entry?.value === key ? 0 : -1}
          onFocus={() => tab(key)}
          icon={icon}
          aria-label={label}
          pressed={selected.includes(key)}
          onPressedChange={(on) => {
            if (!multiple && !on) return;
            const next = multiple
              ? on
                ? [...selected, key]
                : selected.filter((v) => v !== key)
              : [key];
            if (value === undefined) set(next);
            onValueChange?.(next);
          }}
        >
          {iconOnly && icon ? null : label}
        </Toggle>
      ))}
    </div>
  );
}
