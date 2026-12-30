import { existsSync, readdirSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";

const names = (dir, ext) =>
  readdirSync(dir)
    .filter((f) => f.endsWith(ext))
    .map((f) => f.slice(0, -ext.length))
    .sort();
const examples = names("examples", ".jsx");
assert.deepEqual(
  names("prompts", ".json"),
  examples,
  "Each example needs a matching prompt file",
);
for (const name of examples) {
  const { description, prompt, fields } = JSON.parse(
    readFileSync("prompts/" + name + ".json", "utf8"),
  );
  assert(
    description?.trim() && prompt?.trim(),
    name + " needs an overview and a prompt",
  );
  const keys = [...prompt.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]);
  assert.deepEqual(
    [...new Set(keys)].sort(),
    Object.keys(fields).sort(),
    name + " has mismatched fields",
  );
  for (const [key, v] of Object.entries(fields)) {
    const validText = (s) => typeof s === "string" && s.trim().length > 0;
    assert(
      validText(v) ||
        (Number.isSafeInteger(v) && v > 0) ||
        (Array.isArray(v) && v.length && v.every(validText)),
      name + " has an invalid default for " + key,
    );
  }
}
console.log("Checked " + examples.length + " component guides.");

import { resolveSpec } from "./registry.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
assert.deepEqual(names("specs", ".json"), examples);
const components = examples
  .map((id) => {
    const spec = resolveSpec(read("specs/" + id + ".json"), read);
    assert.equal(spec.id, id);
    assert(/^[a-z][a-z0-9-]*$/.test(id));
    for (const key of ["title", "category", "overview"])
      assert(spec[key]?.trim(), id + " missing " + key);
    assert(Number.isFinite(spec.order));
    for (const ref of spec.related ?? [])
      assert(examples.includes(ref), id + " unknown reference " + ref);
    if (spec.inspector && existsSync("lab"))
      assert(
        names("lab", ".jsx").includes(spec.inspector + "Inspector"),
        id + " unknown inspector",
      );
    const { prompt, fields } = spec.guide;
    return {
      ...spec,
      defaultPrompt: prompt.replace(/\{([^}]+)\}/g, (_, k) =>
        Array.isArray(fields[k]) ? fields[k][0] : fields[k],
      ),
      example: readFileSync("examples/" + id + ".jsx", "utf8")
        .replace("../src/index.tsx", "@tzen-ui/react")
        .replace("../tzen.generated.css", "@tzen-ui/react/styles.css"),
    };
  })
  .sort((a, b) => a.order - b.order);
assert.equal(new Set(components.map((p) => p.order)).size, components.length);
// Imported reference material belongs in the private Lab only.
for (const [name, data] of Object.entries({
  components, motion: read("motion-guide.json"), tokens: read("public/tokens.json")
})) {
  assert.doesNotMatch(JSON.stringify(data), /[\p{Script=Han}]|atom63|\btian\b/iu, name + " contains non-English or legacy content");
}
mkdirSync("public", { recursive: true });
writeFileSync(
  "public/components.json",
  JSON.stringify(components, null, 2) + "\n",
);
