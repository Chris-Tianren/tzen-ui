export function resolveSpec(spec, read) {
  const base = spec.source ? read(spec.source) : {};
  const forms = read("forms.json");
  const { id } = spec;
  const tokens =
    base.tokens ??
    (id === "copy-button"
      ? read("motion.json")
      : id === "textarea"
        ? { ...forms.input, ...forms.textarea }
        : forms[id]);
  const {primitive,semantic}=read("foundations.json")
  const resolved=Object.fromEntries(Object.entries(tokens).map(([name,value])=>{
   const role=String(value).match(/^var\(--tzen-(.+)\)$/)?.[1]
   return [name,primitive[semantic[role]]??value]
  }))
  return {
    ...base,
    ...spec,
    tokens:resolved,
    path: id === "button" ? "/" : "/" + id,
    guide: read("prompts/" + id + ".json"),
  };
}
