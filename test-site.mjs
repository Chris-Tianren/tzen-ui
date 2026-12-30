import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";

// Run additional integration checks when the local workspace is present.
if (existsSync("lab.config.mjs") && existsSync("test-guides.mjs")) {
  execFileSync("npm", ["run", "lab"], { stdio: "inherit" });
  await import("./test-guides.mjs");
} else {
  const components = JSON.parse(readFileSync("preview/components.json"));
  const library = await import("./dist/index.js");
  for (const spec of components) {
    assert.ok(spec.example.includes("@tzen-ui/react"), spec.id);
    assert.ok(spec.overview && spec.accessibility, spec.id);
  }
  for (const name of ["Button", "Input", "Toggle", "Switch"])
    assert.ok(library[name]);
  console.log(
    "Checked the package and " + components.length + " published guides.",
  );
}
