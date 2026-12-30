import {Button} from "./src/index.tsx";
import React, { useState, useEffect, useRef } from "react";
import pages from "./registry.js";
import { resolvePart, partElements } from "./parts.mjs";
import "./inspector.css";

export const supported = pages.filter(page=>page.parts?.root).map(page=>page.id);
function targets(stage, id) {
  const spec = pages.find((p) => p.id === id);
  const items = [];
  const roots = stage.querySelectorAll('[data-tzen-component="' + id + '"]');
  roots.forEach((root, i) => {
    const input = root.matches("input,textarea")
      ? root
      : root.querySelector(":scope > input");
    const label =
      input?.labels?.[0]?.textContent.trim() ||
      root.getAttribute("aria-label") ||
      root.textContent.trim() ||
      spec.title;
    for (const key of Object.keys(spec.parts)) {
      const part = resolvePart(pages, id, key);
      if (key === "control" || (key === "focus" && part.states?.focus)) continue;
      for (const el of partElements(root, part)) {
        if (!el.getClientRects().length) continue;
        const nested=el!==root && el.matches("input,textarea,button")
        const partLabel=el.getAttribute("aria-label") || (nested && el.textContent.trim()) || label
        if(key==="focus" && !part.when)continue;
        items.push({
          root,
          el,
          part,
          key,
          input:nested?el:input,
          name: partLabel.slice(0, 32) + " · " + key,
          uid: i + "-" + key + "-" + items.filter(x=>x.root===root&&x.key===key).length,
        });
      }
    }
  });
  return items;
}
function inspect(item, stage) {
  const { el, part, root, input, key } = item;
  const box = el.getBoundingClientRect(),
    origin = stage.getBoundingClientRect();
  const css = getComputedStyle(el, part.pseudo);
  const vars = getComputedStyle(el);
  const state = [];
  if (root.dataset.variant && part.states[root.dataset.variant]) state.push(root.dataset.variant);
  if (
    (input||el).matches(":hover") &&
    !input?.disabled &&
    !input?.checked &&
    !input?.indeterminate
  )
    state.push("hover");
  const control = input || root;
  if (control.getAttribute("aria-pressed") === "true" && part.states.selected) {
    state.push("selected");
    if (control.matches(":enabled:hover")) state.push("selected-hover");
  }
  if (input?.indeterminate) state.push("mixed");
  else if (input?.checked) state.push("checked");
  if (input?.matches(":checked:enabled:hover") && part.states["checked-hover"]) state.push("checked-hover");
  if (input?.disabled || root.matches(":disabled")) state.push("disabled");
  if (input?.readOnly) state.push("read-only");
  if (root.hasAttribute("data-invalid") || input?.getAttribute("aria-invalid") === "true") state.push("invalid");
  if ((input || root).matches(":focus"))
    state.push(input?.checked ? "checked-focus" : "focus");
  if ((input||el).matches(":focus-visible")) state.push("focus-visible");
  if(root.dataset.orientation==="vertical")state.push("vertical")
  if(control.matches(":checked:focus-visible") && part.states["checked-focus-visible"]) state.push("checked-focus-visible");
  if((input||el).matches(":active"))state.push("active")
  if(part.states["pointer-press"] && (input||el).matches(":active:not(:focus-visible)")) state.push("pointer-press")
  if(el.getAttribute("aria-hidden")==="true"&&part.states.hidden)state.push("hidden")
  if(root.dataset.look==="quiet")state.push("quiet")
  if(control.dataset.iconOnly==="true")state.push("icon-only")
  if(el.matches('[aria-hidden="true"]')&&key==="marker")state.push("required")
  if(root.hasAttribute("data-disabled"))state.push("disabled")

  const props = Object.assign(
    {},
    part.properties,
    ...state.map((s) => part.states[s]),
  );
  if (!Object.keys(props).length)
    Object.assign(props, { width: [], height: [], color: [] });
  const rows = Object.entries(props).map(([property, refs]) => ({
    property,
    value: css.getPropertyValue(property),
    tokens: refs.map((name) => [name, vars.getPropertyValue(name).trim()]),
  }));
  for(const [property,refs] of Object.entries(part.behavior??{})){
    const tokens=refs.map(name=>[name,vars.getPropertyValue(name).trim()])
    rows.push({property,value:tokens[0]?.[1],tokens})
  }
  const dim =
    key === "dot"
      ? [css.width, css.height]
      : [box.width, box.height].map((v) => Math.round(v) + "px");
  return {
    rows,
    state: [...new Set(state)].join(" · ") || "default",
    dim: dim.join(" × "),
    rect: {
      left: box.left - origin.left - 3,
      top: box.top - origin.top - 3,
      width: box.width + 6,
      height: box.height + 6,
    },
  };
}

export default function TokenInspector({ name, enabled, close, children }) {
  const stage = useRef(null);
  const [items, list] = useState([]);
  const [uid, select] = useState("");
  const [pinned, pin] = useState(false);
  const [data, set] = useState(null);
  const [copied, report] = useState("");
  const item = items.find((x) => x.uid === uid) || items[0];
  useEffect(() => {
    if (!enabled) {
      list([]);
      pin(false);
      select("");
      set(null);report("");
      return;
    }
    const refresh = () => list(targets(stage.current, name));
    refresh();
    const observer = new MutationObserver(refresh);
    observer.observe(stage.current, { subtree: true, childList: true });
    function escape(e) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", escape);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", escape);
    };
  }, [enabled, name, close]);
  useEffect(() => {
    if (!enabled || !item) return;
    const update = () => {
      const next = inspect(item, stage.current);
      set((old) => (JSON.stringify(old) === JSON.stringify(next) ? old : next));
    };
    update();
    const interval = setInterval(update, 150);
    return () => clearInterval(interval);
  }, [enabled, item]);
  function hit(e) {
    const matches = items.filter(({ el }) => {
      const b = el.getBoundingClientRect();
      return (
        e.clientX >= b.left &&
        e.clientX <= b.right &&
        e.clientY >= b.top &&
        e.clientY <= b.bottom
      );
    });
    return (
      matches.find(x=>x.key==="thumb") || matches.find(x=>x.key==="track") ||
      matches.find((x) => x.key === "box") ||
      matches.find(x=>x.key==="selection") ||
      matches.find(x=>x.part.selector && !x.part.pseudo && !x.part.when && x.key!=="icon" && x.key!=="indicator" && x.el.getAttribute("aria-hidden")!=="true") ||
      matches.find(x=>["marker","description","error"].includes(x.key)) ||
      matches.find((x) => x.key === "label") ||
      matches.find(x=>x.key==="icon" && x.root.dataset.tzenComponent==="toggle") ||
      matches.find((x) => x.key === "root") ||
      matches[0]
    );
  }
  async function copy(token) {
    try {
      await navigator.clipboard.writeText("var(" + token + ")");
      report("Copied " + token);
    } catch {
      report("Copy unavailable. Select the token name.");
    }
  }
  return (
    <>
      <div
        ref={stage}
        className="ti-stage"
        data-inspecting={enabled}
        onClickCapture={e=>{if(enabled&&e.detail){e.preventDefault();e.stopPropagation()}}}
        onPointerMoveCapture={(e) => {
          if (enabled && !pinned) {
            const next = hit(e);
            if (next) select(next.uid);
          }
        }}
        onPointerDownCapture={(e) => {
          if (!enabled || e.button!==0) return;
          e.preventDefault();
          e.stopPropagation();
          const next = hit(e);
          if (next) {
            select(next.uid);
            pin(true);
          }
        }}
      >
        {children}
        {enabled && data && (
          <span aria-hidden="true" className="ti-highlight" style={data.rect} />
        )}
      </div>
      {enabled && item && data && (
        <section className="ti-panel" aria-label="Token inspector">
          <div className="ti-head">
            <select
              aria-label="Inspect part"
              value={item.uid}
              onChange={(e) => {
                select(e.target.value);
                pin(true);
              }}
            >
              {items.map((x) => (
                <option key={x.uid} value={x.uid}>
                  {x.name}
                </option>
              ))}
            </select>
            <span>{data.dim}</span>
            <span>{data.state}</span>
            <Button size="sm" variant="quiet" onClick={() => pin(!pinned)}>
              {pinned ? "Unpin" : "Pin"}
            </Button>
          </div>
          <div className="ti-note">
            {pinned
              ? "Part pinned. Click another part to inspect it."
              : "Hover to inspect. Click to pin."}{" "}
            Click a token to copy its CSS variable. Esc to exit.
          </div>
          <div className="ti-row ti-heading">
            <span>Property</span>
            <span>Rendered</span>
            <span>Design tokens</span>
          </div>
          <div className="ti-body">
            {data.rows.map(({ property, value, tokens }) => (
              <div className="ti-row" key={property}>
                <span>{property}</span>
                <span>
                  {property.includes("color") && (
                    <i style={{ background: value }} />
                  )}
                  {value || "—"}
                </span>
                <div>
                  {tokens.length
                    ? tokens.map(([token, v]) => (
                        <Button size="sm" variant="quiet"
                          key={token}
                          title={"Copy var(" + token + ")"}
                          onClick={() => copy(token)}
                        >
                          {token} <span>{v}</span>
                        </Button>
                      ))
                    : "—"}
                </div>
              </div>
            ))}
          </div>
          <div role="status">{copied}</div>
        </section>
      )}
    </>
  );
}
