import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function recommend(component, tags = []) {
  if (!component?.insights?.length)
    throw Error("No design insights for this component");
  return component.insights.map(({ id, choices, fallback, constraints }) => {
    const match = choices.find((c) => c.when.some((t) => tags.includes(t)));
    const choice = match ?? choices.find((c) => c.id === fallback);
    if (!choice) throw Error("Missing fallback for " + id);
    return {
      id,
      choice: choice.id,
      matched: choice.when.filter((t) => tags.includes(t)),
      usedDefault: !match,
      recommendation: choice.recommendation,
      reason: choice.reason,
      constraints,
    };
  });
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [id, ...tags] = process.argv.slice(2);
  if (id === "motion") {
    console.log(readFileSync(new URL("./public/motion.json", import.meta.url), "utf8"));
    process.exit(0);
  }
  const components = JSON.parse(
    readFileSync(new URL("./public/components.json", import.meta.url)),
  );
  const spec = components.find((c) => c.id === id);
  const decisions = recommend(spec, tags);
  const availableTags = [
    ...new Set(spec.insights.flatMap((i) => i.choices.flatMap((c) => c.when))),
  ];
  console.log(
    JSON.stringify(
      {
        id,
        availableTags,
        unrecognized: tags.filter((t) => !availableTags.includes(t)),
        decisions,
      },
      null,
      2,
    ),
  );
}
