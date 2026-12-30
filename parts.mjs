// A base contributes bindings only. DOM targets always belong to the current part.
export function resolvePart(components, id, key, seen = new Set()) {
  const ref = id + "." + key;
  if (seen.has(ref)) throw new Error("Circular part reference: " + ref);
  seen.add(ref);
  const part = components.find((c) => c.id === id)?.parts?.[key];
  if (!part) throw new Error("Unknown component part: " + ref);
  const base = part.base
    ? resolvePart(components, ...part.base.split("."), seen)
    : {};
  const states = { ...base.states };
  for (const [state, properties] of Object.entries(part.states ?? {})) {
    states[state] = { ...states[state], ...properties };
  }
  return {
    ...part,
    properties: { ...base.properties, ...part.properties },
    states,
  };
}

export function partElements(root, part) {
  if (root.dataset.tzenPart === "group" && part.target !== "group") return [];
  const targets =
    part.target === "self"
      ? [root]
      : [
          ...(root.dataset.tzenPart === part.target ? [root] : []),
          ...Array.from(
            root.querySelectorAll('[data-tzen-part="' + part.target + '"]'),
          ).filter((el) => el.closest("[data-tzen-component]") === root),
        ];
  return part.selector
    ? targets.flatMap((el) => Array.from(el.querySelectorAll(part.selector)))
    : targets;
}
