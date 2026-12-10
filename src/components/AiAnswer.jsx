// src/components/AiAnswer.jsx
import React from "react";

function inlineAnswer(text) {
  return text
    .split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
    .map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={i}>{part.slice(2, -2)}</strong>
      ) : part.startsWith("*") && part.endsWith("*") ? (
        <em key={i}>{part.slice(1, -1)}</em>
      ) : (
        part
      ),
    );
}

export default function AiAnswer({ text }) {
  const lines = String(text || "")
    .replace(/\r/g, "")
    .split("\n");
  const blocks = [];
  let list = [];
  let kind = "";

  const flush = () => {
    if (!list.length) return;
    const items = list.map((x, i) => <li key={i}>{inlineAnswer(x)}</li>);
    blocks.push(
      kind === "ol" ? (
        <ol key={`l${blocks.length}`}>{items}</ol>
      ) : (
        <ul key={`l${blocks.length}`}>{items}</ul>
      ),
    );
    list = [];
    kind = "";
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      flush();
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    const bullet = line.match(/^[-*•]\s+(.+)$/);
    const numbered = line.match(/^\d+[.)]\s+(.+)$/);

    if (heading) {
      flush();
      blocks.push(
        React.createElement(
          `h${Math.min(heading[1].length + 2, 4)}`,
          { key: `h${i}` },
          inlineAnswer(heading[2].replace(/\*\*/g, "")),
        ),
      );
      continue;
    }

    if (bullet || numbered) {
      const next = numbered ? "ol" : "ul";
      if (kind !== next) flush();
      kind = next;
      list.push((bullet || numbered)[1]);
      continue;
    }

    flush();
    const clean = line.replace(/\s*\|\s*/g, " · ").replace(/^---+$/, "");
    if (clean) blocks.push(<p key={`p${i}`}>{inlineAnswer(clean)}</p>);
  }
  flush();

  return <div className="ai-answer">{blocks}</div>;
}
