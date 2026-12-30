import {
  createContext,
  useContext,
  useId,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
const Group = createContext<string | undefined>(undefined);
export function RadioGroup({
  name,
  children,
  className = "",
  ...props
}: ComponentPropsWithoutRef<"div"> & { name?: string }) {
  const id = useId();
  return (
    <Group.Provider value={name || id}>
      <div
        {...props}
        role="radiogroup"
        data-tzen-component="radio"
        data-tzen-part="group"
        className={"tzen-radios " + className}
      >
        {children}
      </div>
    </Group.Provider>
  );
}
export type RadioProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "children" | "value"
> & {
  value: string;
  children: ReactNode;
  description?: ReactNode;
  trailing?: ReactNode;
};
export function Radio({
  children,
  description,
  trailing,
  disabled,
  name,
  ...props
}: RadioProps) {
  const group = useContext(Group);
  return (
    <label
      data-tzen-component="radio"
      data-tzen-part="root"
      className="cb-choice tzen-radio"
      data-state={disabled ? "Disabled" : "Live"}
    >
      <input
        {...props}
        disabled={disabled}
        name={group ?? name}
        data-tzen-part="control"
        type="radio"
      />
      <span aria-hidden="true" className="cb-box" data-tzen-part="box" />
      <span data-tzen-part="copy">
        {children}
        {description && <small>{description}</small>}
      </span>
      {trailing && <span>{trailing}</span>}
    </label>
  );
}
