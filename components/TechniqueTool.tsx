"use client";

import { useMemo, useState } from "react";
import { processTechnique, type CryptoTechnique } from "@/lib/crypto-techniques";

type Props = {
  technique: CryptoTechnique;
};

export default function TechniqueTool({ technique }: Props) {
  const [mode, setMode] = useState(technique.modes[0]?.value ?? "");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const helperText = useMemo(() => {
    if (technique.slug === "vigenere-cipher") {
      return "Demo keyword used here: KEYWORD";
    }
    if (technique.slug === "caesar-cipher") {
      return "Demo shift used here: 3";
    }
    if (technique.slug === "xor-cipher") {
      return "Demo key used here: CYBER";
    }
    return "Educational demo only";
  }, [technique.slug]);

  async function onConvert() {
    setBusy(true);
    setError("");
    const result = await processTechnique(technique.slug, input, mode);
    setOutput(result.output);
    setError(result.error ?? "");
    setBusy(false);
  }

  return (
    <section className="tool-shell">
      <div className="tool-header">
        <h1>{technique.name}</h1>
        <span className="chip">{technique.category}</span>
      </div>

      <div className="content-grid">
        <article className="panel">
          <h2>Definition</h2>
          <p>{technique.definition}</p>

          <h2>Use Case</h2>
          <p>{technique.useCase}</p>

          <h2>Note</h2>
          <p>{technique.caution}</p>
        </article>

        <article className="panel">
          <label htmlFor="mode">{technique.modeLabel}</label>
          <select id="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
            {technique.modes.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <label htmlFor="source">{technique.inputLabel}</label>
          <textarea
            id="source"
            rows={6}
            placeholder={technique.placeholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button onClick={onConvert} disabled={busy}>
            {busy ? "Processing..." : "Convert"}
          </button>

          <p className="hint">{helperText}</p>
          {error ? <p className="error">{error}</p> : null}

          <label htmlFor="output">{technique.outputLabel}</label>
          <textarea id="output" rows={6} value={output} readOnly />
        </article>
      </div>
    </section>
  );
}
