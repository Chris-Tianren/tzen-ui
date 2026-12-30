import type { ComponentPropsWithRef } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  ArrowRight01Icon,
  LinkSquare01Icon,
} from "@hugeicons/core-free-icons";

export type JumpLinkProps = Omit<
  ComponentPropsWithRef<"a">,
  "target" | "href" | "children"
> & {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  variant?: "inline" | "plain";
  tone?: "default" | "muted";
  indicator?: "arrow" | "square" | "none";
};

export function JumpLink({
  href,
  children,
  external = false,
  variant = "inline",
  tone = "default",
  indicator = "arrow",
  rel,
  className = "",
  ...props
}: JumpLinkProps) {
  const icon = external
    ? indicator === "square"
      ? LinkSquare01Icon
      : ArrowUpRight01Icon
    : ArrowRight01Icon;
  return (
    <a
      {...props}
      href={href}
      target={external ? "_blank" : undefined}
      rel={
        external
          ? ["noopener", "noreferrer", rel].filter(Boolean).join(" ")
          : rel
      }
      className={"tzen-jump " + className}
      data-tzen-component="jump-link"
      data-tzen-part="root"
      data-external={external}
      data-variant={variant}
      data-tone={tone}
    >
      <span data-tzen-part="label">{children}</span>
      {indicator !== "none" && (
        <HugeiconsIcon
          data-tzen-part="indicator"
          icon={icon}
          size={15}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      )}
      {external && (
        <span className="tzen-announcement"> (opens in a new tab)</span>
      )}
    </a>
  );
}
