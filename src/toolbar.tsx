import { Toolbar as Primitive } from "@base-ui/react/toolbar";
import { Button, type ButtonProps } from "./button.js";

export type ToolbarProps = Omit<Primitive.Root.Props, "className"> & {
  className?: string;
  surface?: "bare" | "soft" | "floated";
};
export function Toolbar({
  surface = "bare",
  className = "",
  ...props
}: ToolbarProps) {
  return (
    <Primitive.Root
      {...props}
      className={"tzen-toolbar tzen-action-cluster " + className}
      data-tzen-component="toolbar"
      data-tzen-part="root"
      data-surface={surface}
    />
  );
}
export const ToolbarGroup = Primitive.Group;
export const ToolbarSeparator = Primitive.Separator;
export type ToolbarButtonProps = Omit<
  Primitive.Button.Props,
  "render" | "nativeButton"
> & { size?: ButtonProps["size"]; iconOnly?: boolean };
export function ToolbarButton({
  size = "md",
  iconOnly = true,
  disabled,
  ...props
}: ToolbarButtonProps) {
  return (
    <Primitive.Button
      focusableWhenDisabled={false}
      {...props}
      disabled={disabled}
      render={
        <Button
          variant="quiet"
          size={size}
          iconOnly={iconOnly}
          disabled={disabled}
        />
      }
    />
  );
}
