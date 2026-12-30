import React, { useState } from "react";
import { Field } from "../src/index.tsx";
import "../tzen.generated.css";

export default function Example() {
  const [error, setError] = useState("");
  function validate(input) {
    setError(
      input.validity.valueMissing
        ? "Enter your work email."
        : input.validity.typeMismatch
          ? "Add a domain after @, such as example.com."
          : "",
    );
  }
  return (
    <section className="review form-grid">
      <Field
        label="Work email"
        type="email"
        required
        autoComplete="email"
        placeholder="name@example.com"
        description="We’ll send your invitation here."
        error={error}
        onBlur={(event) => validate(event.currentTarget)}
        onChange={(event) => {
          if (error) validate(event.currentTarget);
        }}
      />
    </section>
  );
}
