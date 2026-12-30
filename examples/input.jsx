import React, { useState } from "react";
import { Label, Input } from "../src/index.tsx";
import "../tzen.generated.css";
export default function Example() {
  return (
    <section className="review form-grid">
      <div>
        <Label htmlFor="example-0">Work email</Label>
        <Input
          id="example-0"
          required
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
        />
      </div>
      <div>
        <Label htmlFor="example-1" invalid>
          Invalid
        </Label>
        <Input
          id="example-1"
          required
          aria-invalid="true"
          aria-describedby="problem"
          type="email"
          defaultValue="alex@"
        />
        <small id="problem">Add a domain after @, such as example.com.</small>
      </div>
      <div>
        <Label htmlFor="example-2" requirement="none">
          Read only
        </Label>
        <Input id="example-2" readOnly defaultValue="Studio workspace" />
      </div>
      <div>
        <Label htmlFor="example-3" disabled requirement="none">
          Disabled
        </Label>
        <Input id="example-3" disabled defaultValue="TR-108" />
      </div>
    </section>
  );
}
