import type { ComponentPropsWithRef } from "react";
export type ButtonGroupProps = Omit<ComponentPropsWithRef<"div">, "role"> & {
  orientation?: "horizontal" | "vertical";
};

export function ButtonGroup({
  orientation = "horizontal",
  className = "",
  ...props
}: ButtonGroupProps) {
  return (
    <div
      {...props}
      data-tzen-component="button-group"
      data-tzen-part="root"
      role="group"
      data-orientation={orientation}
      className={"tzen-button-group tzen-action-cluster " + className}
    />
  );
}
