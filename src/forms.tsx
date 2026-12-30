import { textareaRows } from "./defaults.generated.js";
import { useId } from "react";
import type { ComponentPropsWithRef } from "react";
import { Input as BaseInput } from "@base-ui/react/input";
export function Label({
  requirement = "required",
  disabled,
  invalid,
  children,
  className = "",
  ...props
}: ComponentPropsWithRef<"label"> & {
  requirement?: "required" | "optional" | "none";
  disabled?: boolean;
  invalid?: boolean;
}) {
  return (
    <label
      {...props}
      data-disabled={disabled || undefined}
      data-invalid={invalid || undefined}
      data-tzen-component="label"
      data-tzen-part="root"
      className={"tzen-label " + className}
    >
      {children}
      {requirement !== "none" && (
        <span data-tzen-part="marker" aria-hidden={requirement === "required"}>
          {requirement === "required" ? "*" : "Optional"}
        </span>
      )}
    </label>
  );
}
export function Input({
  className = "",
  ...props
}: ComponentPropsWithRef<typeof BaseInput>) {
  return (
    <BaseInput
      {...props}
      data-tzen-component="input"
      data-tzen-part="root"
      className={(state) =>
        "tzen-input " +
        (typeof className === "function" ? (className(state) ?? "") : className)
      }
    />
  );
}

export function Textarea({
  className = "",
  rows = textareaRows,
  minHeight,
  maxHeight,
  style,
  ...props
}: ComponentPropsWithRef<"textarea"> & {
  /** Minimum height in pixels. Defaults to 72. */
  minHeight?: number;
  /** Maximum height in pixels. Defaults to 288. */
  maxHeight?: number;
}) {
  return (
    <textarea
      {...props}
      style={{ minHeight, maxHeight, ...style }}
      rows={rows}
      data-tzen-component="textarea"
      data-tzen-part="root"
      className={"tzen-input tzen-textarea " + className}
    />
  );
}

export type FieldProps = Omit<
  ComponentPropsWithRef<typeof Input>,
  "children" | "aria-invalid"
> & {
  label: string;
  description?: string;
  error?: string;
};
export function Field({
  label,
  description,
  error,
  required,
  disabled,
  id,
  "aria-describedby": external,
  ...props
}: FieldProps) {
  const uid = useId();
  const control = id || uid;
  const describedBy = [
    external,
    description && control + "-hint",
    error && control + "-error",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div data-tzen-component="field" data-tzen-part="root" className="tzen-field">
      <Label
        htmlFor={control}
        requirement={required ? "required" : "none"}
        disabled={disabled}
        invalid={!!error}
      >
        {label}
      </Label>
      <Input
        {...props}
        id={control}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
      />
      {description && (
        <div data-tzen-part="description" id={control + "-hint"}>
          {description}
        </div>
      )}
      {error && (
        <div data-tzen-part="error" role="alert" id={control + "-error"}>
          {error}
        </div>
      )}
    </div>
  );
}
