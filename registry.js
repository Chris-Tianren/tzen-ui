import { resolveSpec } from "./registry.mjs";
const files = import.meta.glob(
  [
    "./{button,button-group,checkbox,copy-button,forms,foundations,jump-link,motion,radio,toggle,toggle-group,toolbar}.json",
    "./prompts/*.json",
    "./specs/*.json",
  ],
  { eager: true, import: "default" },
);
export default Object.entries(files)
  .filter(([path]) => path.startsWith("./specs/"))
  .map(([, spec]) => resolveSpec(spec, (name) => files["./" + name]))
  .sort((a, b) => a.order - b.order);
