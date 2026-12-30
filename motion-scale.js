import base from "./foundations.json";
import guide from "./motion-guide.json";

function scale(kind) {
  return Object.entries(guide[kind]).map(([id, usage]) => {
    const role = kind + "-" + id;
    const value = base.primitive[base.semantic[role]];
    const label =
      kind === "ease" && !["linear", "expressive"].includes(id) ? role : id;
    const name = label
      .split("-")
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join(" ");
    return { id, name, token: "--tzen-" + role, value, usage };
  });
}
export const durations = scale("duration");
export const easings = scale("ease");
export const points = (value) =>
  value === "linear"
    ? [0, 0, 1, 1]
    : value.slice(13, -1).split(",").map(Number);
export const timing = Object.fromEntries(
  durations.map(({ id, value }) => [id, parseFloat(value)]),
);
