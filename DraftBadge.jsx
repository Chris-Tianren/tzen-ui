import React from "react";
export default function DraftBadge({ spec }) {
  if (spec?.status !== "draft") return null;
  return (
    <span
      className="tzen-draft"
      style={{
        display: "inline-block",
        marginInlineStart: 8,
        verticalAlign: "middle",
        background: "#8882",
        color: "inherit",
        font: "500 11px/18px var(--tzen-font-family-body)",
        letterSpacing: 0,
        borderRadius: 5,
        paddingInline: 6,
      }}
    >
      Draft
    </span>
  );
}
