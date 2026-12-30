import { Button as Primitive } from "@base-ui/react/button";
import type { ComponentPropsWithRef } from "react";
export type ButtonVariant =
  | "default"
  | "primary"
  | "secondary"
  | "outline"
  | "quiet"
  | "floated"
  | "link"
  | "danger";

export type ButtonProps = Omit<
  ComponentPropsWithRef<typeof Primitive>,
  "className" | "style" | "children"
> & {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  iconOnly?: boolean;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export function Button({
  variant = "default",
  size = "md",
  loading = false,
  iconOnly = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <Primitive
      data-tzen-component="button"
      data-tzen-part="root"
      {...props}
      type={type}
      disabled={disabled || loading}
      focusableWhenDisabled={loading || props.focusableWhenDisabled}
      aria-busy={loading || undefined}
      className={"tzen-button " + className}
      data-look={variant}
      data-size={size}
      data-icon-only={iconOnly || undefined}
    >
      <span data-tzen-part="content" className="tzen-button-content">
        {children}
      </span>
      {loading && (
        <span
          data-tzen-part="spinner"
          className="tzen-button-spinner"
          aria-hidden="true"
        />
      )}
    </Primitive>
  );
}
