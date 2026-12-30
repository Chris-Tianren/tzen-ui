import React, { useState } from "react";
import { Label, Textarea } from "../src/index.tsx";
import "../tzen.generated.css";
export default function Example() {
  return (
    <section className="review form-grid">
      <div>
        <Label htmlFor="example-0">Project brief</Label>
        <Textarea
          id="example-0"
          required
          rows={3}
          minHeight={72}
          maxHeight={288}
          placeholder="Describe your project…"
        />
      </div>
      <div>
        <Label htmlFor="example-1" invalid>
          Invalid
        </Label>
        <Textarea
          id="example-1"
          required
          aria-invalid="true"
          aria-describedby="problem"
        />
        <small id="problem">Enter a project description.</small>
      </div>
      <div>
        <Label htmlFor="example-2" requirement="none">
          Read only
        </Label>
        <Textarea
          id="example-2"
          readOnly
          defaultValue={"Review the first draft.\nShare feedback by Friday."}
        />
      </div>
      <div>
        <Label htmlFor="example-3" disabled requirement="none">
          Disabled
        </Label>
        <Textarea id="example-3" disabled defaultValue="Editing is disabled." />
      </div>
    </section>
  );
}
