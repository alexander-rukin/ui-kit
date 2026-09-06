// Generator for the machine-readable cheat sheet of this kit.
//
// Why: the showcase is made for a human - you OPEN it and look. A coding agent
// does not open it, so it guesses names instead, and invents token keys that do
// not exist (FS.h3, SP.md, FONT.display were all made up once, and only tsc
// caught them). This file gives the agent the same reference the human gets from
// the showcase.
//
// The source of truth is the source code, never a hand-written list: a
// hand-written one drifts on the first edit. Run: node scripts/gen-agent-index.mjs
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "..", "src");
const TOKENS = join(HERE, "..", "..", "tokens", "build", "tokens.ts");
const OUT = join(HERE, "..", "AGENT-INDEX.md");

/** Component props: the body of type/interface XProps. Enough to call it right. */
function propsOf(code, name) {
  // A union type (`type XProps = A | B`) has no body of its own. Matching
  // `[^{]*{` on it would run past the declaration and print the first unrelated
  // object literal in the file as if those were the props, so bail out and say so.
  const decl = new RegExp(`type\\s+${name}Props\\s*=([^;{]*)`, "m").exec(code);
  if (decl && decl[1].includes("|")) return ["// union type - read the source"];
  const re = new RegExp(
    `(?:type|interface)\\s+${name}Props[^{]*\\{([\\s\\S]*?)\\n\\}`,
    "m",
  );
  const m = code.match(re);
  if (!m) return [];
  return m[1]
    .split("\n")
    .map((l) => l.replace(/\/\/.*$/, "").trim())
    .filter((l) => /^[\w"']+\??\s*:/.test(l))
    .map((l) => l.replace(/;$/, "").replace(/\s+/g, " "))
    .slice(0, 14);
}

const exportRe = /export\s+(?:const|function)\s+([A-Z]\w*)/g;
const rows = [];
for (const file of readdirSync(SRC).filter((f) => f.endsWith(".tsx")).sort()) {
  const code = readFileSync(join(SRC, file), "utf8");
  const names = [...code.matchAll(exportRe)].map((m) => m[1]);
  for (const name of new Set(names)) {
    rows.push({ name, file, props: propsOf(code, name) });
  }
}

/** Pull the ACTUAL keys out of tokens.ts - exactly what gets guessed wrong. */
function tokenGroups() {
  let code;
  try {
    code = readFileSync(TOKENS, "utf8");
  } catch {
    return "_tokens.ts is not built: run `npm run build` in packages/tokens_\n";
  }
  const out = [];
  // Style Dictionary prints each group as a single line of JSON - parse it as
  // JSON rather than regexing the body, so the values always match the build.
  for (const m of code.matchAll(/^export const (\w+) = (\{.*\}) as const;$/gm)) {
    const [, group, json] = m;
    let obj;
    try { obj = JSON.parse(json); } catch { continue; }
    const pairs = Object.entries(obj).map(([k, v]) => {
      const val = typeof v === "object" ? `{${Object.keys(v).join("|")}}` : String(v);
      return `${k}=${val.length > 40 ? val.slice(0, 40) + "…" : val}`;
    });
    out.push(`- **${group}**: ${pairs.join(", ")}`);
  }
  // Colours are NOT an exported constant: makeTheme(dark) returns them. Say so
  // explicitly, or `import { C }` gets written by analogy with FS/SP and fails.
  const theme = code.match(/const _light: ThemeData = (\{.*\});$/m);
  if (theme) {
    try {
      const t = JSON.parse(theme[1]);
      out.push(
        `- **C** (colours) - only through \`makeTheme(dark)\`, not a separate export: ${Object.keys(t.C).join(", ")}`,
      );
      out.push(`- **PRIO**: ${Object.keys(t.PRIO).join(", ")} (each: label, fg, dot)`);
      out.push("- `makeTheme(dark)` returns: C, AUTHORS, TAG_STYLE, PRIO, STATUS, dark");
    } catch { /* the format changed - stay silent rather than print a guess */ }
  }
  return out.join("\n") + "\n";
}

const lines = [
  "# UI kit: reference for a coding agent",
  "",
  "Generated from the sources: `node packages/ui/scripts/gen-agent-index.mjs`.",
  "Do not edit by hand - it will be overwritten. The human version is the showcase.",
  "",
  "Always import from the package root:",
  "",
  '```ts',
  'import { Button, Card, DetailSheet } from "@rukin/ui";',
  'import { C, FS, FW, R, SP, FONT } from "@rukin/tokens";',
  '```',
  "",
  "## Tokens (the real keys - do not invent your own)",
  "",
  tokenGroups(),
  `## Components (${rows.length})`,
  "",
];

for (const r of rows.sort((a, b) => a.name.localeCompare(b.name))) {
  lines.push(`### ${r.name}  \`${r.file}\``);
  if (r.props.length) {
    lines.push("```ts");
    lines.push(...r.props);
    lines.push("```");
  } else {
    lines.push("_props are not declared as a separate type - read the source_");
  }
  lines.push("");
}

writeFileSync(OUT, lines.join("\n"));
console.log(`AGENT-INDEX.md: ${rows.length} exports from ${readdirSync(SRC).filter((f) => f.endsWith(".tsx")).length} files`);
