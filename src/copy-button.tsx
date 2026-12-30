import { Button, type ButtonProps } from "./button.js";
import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Copy01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { FeedbackSwap, TzenChecked } from "./feedback.js";

export type CopyButtonProps = Pick<
  ButtonProps,
  "variant" | "size" | "disabled" | "iconOnly" | "className" | "style" | "ref"
> & {
  value: string;
  label?: string;
  copiedLabel?: string;
};

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  variant = "quiet",
  size = "md",
  iconOnly = false,
  disabled,
  className = "",
  ...props
}: CopyButtonProps) {
  const [result, setResult] = useState<"idle" | "success" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const request = useRef(0);
  useEffect(() => {
    setResult("idle");
    return () => {
      request.current++;
      clearTimeout(timer.current);
    };
  }, [value]);
  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    const id = ++request.current;
    const duration = parseFloat(
      getComputedStyle(event.currentTarget).getPropertyValue("--tzen-motion-soft-feedback-duration"),
    );
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      if (id !== request.current) return;
      setResult("success");
    } catch {
      if (id !== request.current) return;
      setResult("error");
    }
    timer.current = setTimeout(() => setResult("idle"), duration);
  }
  const success = result === "success";
  const feedback = result === "error" ? "Retry" : copiedLabel;
  const pixels = { sm: 14, md: 16, lg: 18 }[size];
  return (
    <>
      <Button
        {...props}
        data-tzen-component="copy-button"
        data-copy-state={result}
        className={"tzen-copy tzen-soft " + className}
        size={size}
        iconOnly={iconOnly}
        variant={variant}
        disabled={disabled || !value}
        aria-label={result === "idle" ? label : feedback}
        onClick={copy}
      >
        <FeedbackSwap
          active={result !== "idle"}
          feedback={
            <>
              {result === "error" ? (
                <HugeiconsIcon
                  icon={Cancel01Icon}
                  size={pixels}
                  aria-hidden="true"
                />
              ) : (
                <TzenChecked animate={success} size={pixels} />
              )}
              {!iconOnly && feedback}
            </>
          }
        >
          <HugeiconsIcon
            icon={Copy01Icon}
            strokeWidth={1.8}
            size={pixels}
            aria-hidden="true"
          />
          {!iconOnly && label}
        </FeedbackSwap>
      </Button>
      <span role="status" className="tzen-announcement">
        {success
          ? copiedLabel
          : result === "error"
            ? "Copy failed. Try again."
            : ""}
      </span>
    </>
  );
}
