import TokenInspector, { supported } from "./TokenInspector";
import Prompt from "./Prompt.jsx";
import React, { useState } from "react";
import { CopyButton, Switch, ToggleGroup } from "./src/index.tsx";
const demos = import.meta.glob("./examples/*.jsx", {
  eager: true,
  import: "default",
});
const sources = import.meta.glob("./examples/*.jsx", {
  eager: true,
  query: "?raw",
  import: "default",
});

export default function Example({ name }) {
  const [view, setView] = useState(0);
  const [inspect, toggle] = useState(false);
  const close = React.useCallback(() => toggle(false), []);
  const code = view === 1;
  const file = "./examples/" + name + ".jsx";
  const Demo = demos[file],
    source = sources[file]
      .trim()
      .replace("../tzen.generated.css", "@tzen-ui/react/styles.css")
      .replace("../src/index.tsx", "@tzen-ui/react");
  return (
    <section className="example" aria-label="Component example">
      <div className="example-bar">
        <ToggleGroup aria-label="Example view" variant="track"
          options={["Preview","Code","AI Prompt"].map((label,i)=>({value:String(i),label}))}
          value={[String(view)]} onValueChange={([next])=>{close();setView(Number(next))}} />
        {view === 0 && supported.includes(name) && (
          <Switch className="ti-toggle" checked={inspect} onChange={e=>toggle(e.target.checked)}>Inspect tokens</Switch>
        )}
        {view !== 2 && (
          <CopyButton size="sm" value={source} label="Copy code" />
        )}
      </div>
      <Prompt name={name} visible={view === 2} />
      <div hidden={view !== 0}>
        <TokenInspector name={name} enabled={inspect} close={close}>
          <Demo />
        </TokenInspector>
      </div>
      {code && (
        <pre tabIndex={0} aria-label="JSX example">
          <code>
            {source
              .split(
                /("(?:\\.|[^"\\])*"|\b(?:import|from|export|default|function|return|const|if|else|true|false)\b|<\/?[A-Z]\w*)/g,
              )
              .map((s, i) =>
                i % 2 ? (
                  <span
                    key={i}
                    className={
                      s.startsWith('"')
                        ? "literal"
                        : s.startsWith("<")
                          ? "tag"
                          : "keyword"
                    }
                  >
                    {s}
                  </span>
                ) : (
                  s
                ),
              )}
          </code>
        </pre>
      )}
    </section>
  );
}
