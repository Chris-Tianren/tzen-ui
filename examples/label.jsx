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
        <Label htmlFor="example-1" requirement="optional">
          Display name
        </Label>
        <Input id="example-1" />
      </div>
      <div>
        <Label htmlFor="example-2" requirement="none">
          Company
        </Label>
        <Input id="example-2" />
      </div>
      <div>
        <Label htmlFor="example-3" disabled requirement="none">
          Account ID
        </Label>
        <Input id="example-3" disabled defaultValue="TR-108" />
      </div>
    </section>
  );
}
