import type { ComponentPropsWithRef, ReactNode } from "react";
export type SwitchProps = Omit<
  ComponentPropsWithRef<"input">,
  "type" | "role" | "aria-checked" | "children" | "size"
> & {
  children: ReactNode;
  labelPosition?: "start" | "end";
};
export function Switch({
  children,
  labelPosition = "end",
  className = "",
  style,
  ...input
}: SwitchProps) {
  return (
    <label
      className={"tzen-switch " + className}
      style={style}
      data-label-position={labelPosition}
      data-tzen-component="switch"
      data-tzen-part="root"
    >
      <input
        {...input}
        type="checkbox"
        role="switch"
        data-tzen-part="control"
      />
      <span
        className="tzen-switch-track"
        data-tzen-part="track"
        aria-hidden="true"
      >
        <span data-tzen-part="thumb" />
      </span>
      <span data-tzen-part="label">{children}</span>
    </label>
  );
}
