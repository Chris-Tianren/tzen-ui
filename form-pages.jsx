import React from "react";
import { Label, Input, Textarea } from "./src/forms.tsx";
export function FormDiagram({ id }) {
  const label = id === "label",
    multiline = id === "textarea";
  const Control = multiline ? Textarea : Input;
  return (
    <div className="figure form-figure">
      {label ? <Label htmlFor="diagram-input">Work email</Label> : null}
      <Control
        id="diagram-input"
        aria-label={multiline ? "Project brief" : "Work email"}
        defaultValue={
          multiline
            ? "Design a new home page.\nStart with mobile."
            : "alex@studio.co"
        }
      />
      <i className="surface">1</i>
      <i className="form-second">2</i>
      <i className="form-third">3</i>
    </div>
  );
}
