import { useState, type ComponentPropsWithRef, type ReactNode } from "react";
export type ToggleProps = Omit<
  ComponentPropsWithRef<"button">,
  "aria-pressed" | "type"
> & {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  icon?: ReactNode;
};
export function Toggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  onClick,
  icon,
  children,
  className = "",
  ...props
}: ToggleProps) {
  const [local, set] = useState(defaultPressed);
  const on = pressed ?? local;
  const hasLabel = children != null && children !== false;
  return (
    <button
      {...props}
      type="button"
      aria-pressed={on}
      data-tzen-component="toggle"
      data-tzen-part="root"
      data-icon-only={!hasLabel}
      className={"tzen-toggle " + className}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (pressed === undefined) set(!on);
        onPressedChange?.(!on);
      }}
    >
      {icon && (
        <span data-tzen-part="icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {hasLabel && <span data-tzen-part="label">{children}</span>}
    </button>
  );
}
