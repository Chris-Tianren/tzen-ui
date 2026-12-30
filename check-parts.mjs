import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { resolvePart } from "./parts.mjs";
const read = (file) => readFileSync(file, "utf8");
const components = JSON.parse(read("public/components.json"));
const css = read("tzen.generated.css");
const names = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
let count = 0;
for (const c of components) {
  assert(c.parts?.root, c.id + " missing root");
  for (const [, , key] of c.anatomy ?? [])
    assert(Object.hasOwn(c.parts, key), c.id + " unmapped anatomy: " + key);
  for (const key of Object.keys(c.parts)) {
    const p = resolvePart(components, c.id, key);
    assert(/^[a-z][a-z-]*$/.test(p.target));
    for (const map of [
      p.properties,
      ...Object.values(p.states),
      p.behavior ?? {},
    ]) {
      for (const [prop, refs] of Object.entries(map)) {
        assert(Array.isArray(refs), prop);
        for (const ref of refs)
          assert(
            names.has(ref),
            c.id + "." + key + " " + prop + " unknown token " + ref,
          );
      }
    }
    count++;
  }
}
console.log("Checked " + count + " parts.");
