import {
  useLayoutEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { TzenChecked } from "./feedback.js";

export type CheckboxProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "children"
> & { children: ReactNode; indeterminate?: boolean };
export function Checkbox({
  children,
  indeterminate = false,
  disabled,
  ...props
}: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  });
  return (
    <label
      data-tzen-component="checkbox"
      data-tzen-part="root"
      className="cb-choice"
      data-state={disabled ? "Disabled" : "Live"}
    >
      <input
        {...props}
        disabled={disabled}
        data-tzen-part="control"
        type="checkbox"
        ref={ref}
        onChange={(event) => {
          props.onChange?.(event);
          if (indeterminate) event.currentTarget.indeterminate = true;
        }}
      />
      <span aria-hidden="true" data-tzen-part="box" className="cb-box">
        <TzenChecked />
        <i data-tzen-part="dash" />
      </span>
      {children}
    </label>
  );
}
export function CheckboxGroup({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      {...props}
      data-tzen-component="checkbox"
      data-tzen-part="group"
      className={"cb-group " + className}
      role="group"
    />
  );
}
